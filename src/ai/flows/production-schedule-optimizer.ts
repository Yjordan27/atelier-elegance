'use server';
/**
 * @fileOverview An AI tool to assist administrators in optimizing production capacity,
 * scheduling orders efficiently, and recommending available production/delivery dates
 * based on current workload and demand.
 *
 * - productionScheduleOptimizer - A function that optimizes the production schedule for a given order.
 * - ProductionScheduleOptimizerInput - The input type for the productionScheduleOptimizer function.
 * - ProductionScheduleOptimizerOutput - The return type for the productionScheduleOptimizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// --- Shared Schemas ---
const ProductionCapacitySchema = z.object({
  maxOrdersPerDay: z.number().describe('Maximum number of orders that can be handled per day.'),
  maxUrgentOrdersPerDay: z.number().describe('Maximum number of urgent orders per day.'),
  workingHoursStart: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).describe('Start of working hours (HH:MM).'),
  workingHoursEnd: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).describe('End of working hours (HH:MM).'),
  nonWorkingDates: z.array(z.string().datetime().describe('ISO date string for non-working days.')).describe('List of non-working dates (e.g., weekends, holidays).')
});

const OrderWorkloadSchema = z.object({
  orderId: z.string().describe('Unique identifier for the order.'),
  orderType: z.string().describe('Type of the order (e.g., "Confección nueva", "Arreglo").'),
  urgency: z.enum(['Normal', 'Urgente', 'Muy urgente']).describe('Urgency level of the order.'),
  estimatedHoursRemaining: z.number().describe('Estimated hours required to complete this order.'),
  currentStatus: z.string().describe('Current status of the order (e.g., "En confección").'),
  dueDate: z.string().datetime().describe('Expected due date for the order (ISO date string).')
});

const OrderToScheduleSchema = z.object({
  orderId: z.string().describe('Unique identifier for the order to be scheduled.'),
  orderType: z.string().describe('Type of the order (e.g., "Confección nueva", "Arreglo").'),
  urgency: z.enum(['Normal', 'Urgente', 'Muy urgente']).describe('Urgency level of the order.'),
  estimatedHoursNeeded: z.number().describe('Estimated total hours required for this order.'),
  clientDesiredDeliveryDate: z.string().datetime().optional().describe('Client’s desired delivery date (ISO date string).')
});

// --- Tool Definition ---
const CalculateDeliveryDateInputSchema = z.object({
  startDate: z.string().datetime().describe('The proposed start date for production (ISO date string).'),
  estimatedHoursNeeded: z.number().describe('Estimated total hours required for the order.'),
  productionCapacity: ProductionCapacitySchema.describe('Configuration for production capacity, used to determine working days and hours.')
});

const CalculateDeliveryDateOutputSchema = z.object({
  deliveryDate: z.string().datetime().describe('The calculated delivery date (ISO date string).')
});

// Helper function to extract date part only (YYYY-MM-DD)
const getDateOnlyString = (date: Date): string => date.toISOString().split('T')[0];

const calculateDeliveryDateTool = ai.defineTool(
  {
    name: 'calculateDeliveryDate',
    description: 'Calculates the estimated delivery date based on a proposed start date, estimated total hours needed, and the provided production capacity settings (e.g., non-working days, daily working hours).',
    inputSchema: CalculateDeliveryDateInputSchema,
    outputSchema: CalculateDeliveryDateOutputSchema
  },
  async (input) => {
    const { startDate, estimatedHoursNeeded, productionCapacity } = input;
    let currentWorkingDay = new Date(startDate);

    const [startHour, startMinute] = productionCapacity.workingHoursStart.split(':').map(Number);
    const [endHour, endMinute] = productionCapacity.workingHoursEnd.split(':').map(Number);
    const dailyWorkingHours = (endHour - startHour) + (endMinute - startMinute) / 60;
    const actualDailyWorkingHours = dailyWorkingHours > 0 && dailyWorkingHours <= 24 ? dailyWorkingHours : 8; // Default to 8 if calculation is problematic

    let hoursLeftToComplete = estimatedHoursNeeded;

    // Helper to check if a date is a working day
    const isWorkingDay = (date: Date): boolean => {
      const dayOfWeek = date.getDay(); // Sunday - 0, Saturday - 6
      const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
      const isNonWorkingDate = productionCapacity.nonWorkingDates.some(
        (nwDate) => getDateOnlyString(new Date(nwDate)) === getDateOnlyString(date)
      );
      return !isWeekend && !isNonWorkingDate;
    };

    // Find the actual first working day if startDate is not one or passed working hours
    while (!isWorkingDay(currentWorkingDay)) {
        currentWorkingDay.setDate(currentWorkingDay.getDate() + 1);
    }
    
    // Iterate through days, deducting hours
    while (hoursLeftToComplete > 0) {
      if (isWorkingDay(currentWorkingDay)) {
        hoursLeftToComplete -= actualDailyWorkingHours;
      }
      
      if (hoursLeftToComplete <= 0) {
        // If all hours are accounted for on this day, this is the delivery day.
        // Set time to end of working hours on that day for consistency.
        currentWorkingDay.setHours(endHour, endMinute, 0, 0);
        break;
      }

      // Move to the next day
      currentWorkingDay.setDate(currentWorkingDay.getDate() + 1);
      // If the next day is not a working day, keep advancing until a working day is found
      while (!isWorkingDay(currentWorkingDay)) {
          currentWorkingDay.setDate(currentWorkingDay.getDate() + 1);
      }
    }

    return { deliveryDate: currentWorkingDay.toISOString() };
  }
);


// --- Flow Schemas ---
const ProductionScheduleOptimizerInputSchema = z.object({
  currentWorkload: z.array(OrderWorkloadSchema).describe('List of orders currently in progress.'),
  productionCapacity: ProductionCapacitySchema.describe('Configuration for production capacity.'),
  orderToSchedule: OrderToScheduleSchema.describe('The specific order that needs to be scheduled.'),
  todayDate: z.string().datetime().describe('The current date (ISO date string) to consider as the starting point for scheduling.')
});
export type ProductionScheduleOptimizerInput = z.infer<typeof ProductionScheduleOptimizerInputSchema>;

const SuggestedDateSchema = z.object({
  startDate: z.string().datetime().describe('Suggested production start date (ISO date string).'),
  deliveryDate: z.string().datetime().describe('Suggested production delivery date (ISO date string).')
});

const ProductionScheduleOptimizerOutputSchema = z.object({
  optimalSchedule: SuggestedDateSchema.describe('The most optimal suggested production and delivery dates.'),
  reasoning: z.string().describe('Explanation for the suggested optimal dates, considering workload, capacity, and urgency.'),
  alternativeSuggestions: z.array(z.object({
    startDate: z.string().datetime().describe('Alternative production start date (ISO date string).'),
    deliveryDate: z.string().datetime().describe('Alternative production delivery date (ISO date string).'),
    note: z.string().describe('Note explaining the alternative (e.g., "Requires higher urgency classification", "Earlier if current urgent orders finish earlier").')
  })).optional().describe('List of alternative scheduling options.'),
  status: z.enum(['Available', 'LimitedAvailability', 'Full']).describe('Overall availability status for the desired period, considering the order to schedule. "Available" (🟢 Disponible), "LimitedAvailability" (🟡 Pocas plazas), "Full" (🔴 Completo)'),
  clientDesiredDateFeasible: z.boolean().describe('Indicates if the client’s desired delivery date is feasible according to the current schedule and capacity.')
});
export type ProductionScheduleOptimizerOutput = z.infer<typeof ProductionScheduleOptimizerOutputSchema>;

export async function productionScheduleOptimizer(input: ProductionScheduleOptimizerInput): Promise<ProductionScheduleOptimizerOutput> {
  return productionScheduleOptimizerFlow(input);
}

const scheduleOptimizerPrompt = ai.definePrompt({
  name: 'productionScheduleOptimizerPrompt',
  input: { schema: ProductionScheduleOptimizerInputSchema },
  output: { schema: ProductionScheduleOptimizerOutputSchema },
  tools: [calculateDeliveryDateTool],
  prompt: `You are an expert production scheduler for a tailoring and garment manufacturing business. Your task is to analyze the current workload, production capacity, and the urgency of a specific new order to suggest optimal production and delivery dates. You must also provide alternative suggestions if the client's desired date is not feasible, and explain your reasoning.

Today's Date: {{{todayDate}}}

---
Current Production Capacity:
- Max orders per day: {{{productionCapacity.maxOrdersPerDay}}}
- Max urgent orders per day: {{{productionCapacity.maxUrgentOrdersPerDay}}}
- Working hours: from {{{productionCapacity.workingHoursStart}}} to {{{productionCapacity.workingHoursEnd}}}
- Non-working dates (ISO format):
{{#each productionCapacity.nonWorkingDates}}- {{{this}}}
{{/each}}

---
Current Workload (Orders in progress):
{{#if currentWorkload}}
{{#each currentWorkload}}
- Order ID: {{{orderId}}}, Type: {{{orderType}}}, Urgency: {{{urgency}}}, Estimated Hours Remaining: {{{estimatedHoursRemaining}}}h, Status: {{{currentStatus}}}, Due Date: {{{dueDate}}}
{{/each}}
{{else}}
No orders currently in progress.
{{/if}}

---
Order to Schedule:
- Order ID: {{{orderToSchedule.orderId}}}
- Order Type: {{{orderToSchedule.orderType}}}
- Urgency: {{{orderToSchedule.urgency}}}
- Estimated Total Hours Needed: {{{orderToSchedule.estimatedHoursNeeded}}}h
{{#if orderToSchedule.clientDesiredDeliveryDate}}
- Client Desired Delivery Date: {{{orderToSchedule.clientDesiredDeliveryDate}}}
{{else}}
- Client has no specific desired delivery date.
{{/if}}

---
Based on the information above, act as an intelligent scheduling assistant. Your primary goal is to find the earliest possible start date for the 'Order to Schedule' that respects the current workload and production capacity. Once you determine a potential start date, **you must use the 'calculateDeliveryDate' tool to get the precise delivery date based on the estimated hours needed.**

Guidelines for your reasoning:
1.  **Prioritize Urgency**: 'Muy urgente' orders should take precedence.
2.  **Respect Capacity**: Do not exceed 'maxOrdersPerDay' or 'maxUrgentOrdersPerDay' on any given day.
3.  **Avoid Non-Working Dates**: Do not schedule work on 'nonWorkingDates'.
4.  **Consider Client Desired Date**: If 'clientDesiredDeliveryDate' is provided, try to meet it. If not possible, explain why and provide the closest feasible alternative. For each alternative start date, use the 'calculateDeliveryDate' tool to get its delivery date.
5.  **Provide Alternatives**: Offer at least one or two sensible alternative scheduling options, explaining the conditions or trade-offs (e.g., "Requires higher urgency classification", "Earlier if current urgent orders finish earlier").
6.  **Determine Status**: Output the overall availability status based on how easy it is to fit the order, outputting "Available", "LimitedAvailability", or "Full".
7.  **Client Desired Date Feasibility**: Clearly state if the `clientDesiredDeliveryDate` is feasible.

Provide your response in JSON format according to the output schema.`
});

const productionScheduleOptimizerFlow = ai.defineFlow(
  {
    name: 'productionScheduleOptimizerFlow',
    inputSchema: ProductionScheduleOptimizerInputSchema,
    outputSchema: ProductionScheduleOptimizerOutputSchema
  },
  async (input) => {
    const {output} = await scheduleOptimizerPrompt(input);
    return output!;
  }
);