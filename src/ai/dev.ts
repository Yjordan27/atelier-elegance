import { config } from 'dotenv';
config();

import '@/ai/flows/client-request-summarizer.ts';
import '@/ai/flows/admin-catalog-content-generator.ts';
import '@/ai/flows/production-schedule-optimizer.ts';
import '@/ai/flows/client-assistant-flow.ts';
