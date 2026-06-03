
import { MainCategory } from "./types";

export const CATALOG_DATA: MainCategory[] = [
  {
    id: 'uniformes-escolares',
    name: 'Uniformes Escolares',
    description: 'Confección de uniformes de gala y diario para las mejores instituciones.',
    imageUrl: 'https://picsum.photos/seed/school1/800/600',
    imageHint: 'school uniforms',
    subCategories: [
      {
        id: 'ietec',
        name: 'Colegio IETEC',
        description: 'Colección oficial de uniformes para el Instituto Técnico Industrial.',
        imageUrl: 'https://picsum.photos/seed/ietec/600/400',
        imageHint: 'school building',
        fabrics: [
          {
            id: 'f1',
            name: 'Casimir IETEC Azul',
            description: 'Tela de alta resistencia para pantalones y faldas.',
            imageUrl: 'https://picsum.photos/seed/fabric1/300/300',
            imageHint: 'blue fabric'
          },
          {
            id: 'f2',
            name: 'Piqué Blanco Premium',
            description: 'Algodón fresco para polos institucionales.',
            imageUrl: 'https://picsum.photos/seed/fabric2/300/300',
            imageHint: 'white fabric'
          }
        ],
        items: [
          {
            id: 'u1',
            title: 'Uniforme de Gala IETEC',
            description: 'Conjunto completo de gala con acabados de alta costura.',
            imageUrl: 'https://picsum.photos/seed/uniform-gala/600/800',
            imageHint: 'gala uniform',
            category: 'Uniformes'
          },
          {
            id: 'u2',
            title: 'Sudadera Deportiva IETEC',
            description: 'Tela térmica y resistente para educación física.',
            imageUrl: 'https://picsum.photos/seed/sport-uniform/600/800',
            imageHint: 'sport uniform',
            category: 'Uniformes'
          }
        ]
      },
      {
        id: 'scipion',
        name: 'Colegio Scipion',
        description: 'Uniformes de gala y diario para el Colegio Scipion.',
        imageUrl: 'https://picsum.photos/seed/scipion/600/400',
        imageHint: 'school crest',
        fabrics: [
          {
            id: 'f3',
            name: 'Lana Gris Scipion',
            description: 'Textura suave y elegante para sacos y pantalones.',
            imageUrl: 'https://picsum.photos/seed/fabric3/300/300',
            imageHint: 'gray fabric'
          }
        ],
        items: [
          {
            id: 'u3',
            title: 'Chaqueta de Gala Scipion',
            description: 'Confeccionada con materiales premium y forro térmico.',
            imageUrl: 'https://picsum.photos/seed/scipion-jacket/600/800',
            imageHint: 'school jacket',
            category: 'Uniformes'
          }
        ]
      },
      {
        id: 'mauxi',
        name: 'Colegio Mauxi',
        description: 'Exclusividad y tradición para el Colegio María Auxiliadora.',
        imageUrl: 'https://picsum.photos/seed/mauxi/600/400',
        imageHint: 'catholic school',
        fabrics: [
          {
            id: 'f4',
            name: 'Poliéster Antifluidos Mauxi',
            description: 'Ideal para delantales y uniformes de primaria.',
            imageUrl: 'https://picsum.photos/seed/fabric4/300/300',
            imageHint: 'checkered fabric'
          }
        ],
        items: [
          {
            id: 'u4',
            title: 'Jardinera Mauxi',
            description: 'Diseño tradicional con cuadros y costuras reforzadas.',
            imageUrl: 'https://picsum.photos/seed/mauxi-dress/600/800',
            imageHint: 'school girl dress',
            category: 'Uniformes'
          }
        ]
      }
    ]
  },
  {
    id: 'vestidos-gala',
    name: 'Vestidos de Gala',
    description: 'Diseños exclusivos para eventos inolvidables.',
    imageUrl: 'https://picsum.photos/seed/gala1/800/600',
    imageHint: 'evening dresses',
    subCategories: [
      {
        id: 'noche',
        name: 'Colección Noche Estelar',
        description: 'Elegancia y brillo para eventos nocturnos.',
        imageUrl: 'https://picsum.photos/seed/night/600/400',
        imageHint: 'starry night',
        fabrics: [
          {
            id: 'f5',
            name: 'Seda Italiana',
            description: 'Caída perfecta y brillo sutil.',
            imageUrl: 'https://picsum.photos/seed/silk/300/300',
            imageHint: 'silk fabric'
          }
        ],
        items: [
          {
            id: 'v1',
            title: 'Vestido "Seda Real"',
            description: 'Un diseño icónico en seda azul profundo.',
            imageUrl: 'https://picsum.photos/seed/blue-dress/600/800',
            imageHint: 'blue evening dress',
            category: 'Vestidos'
          }
        ]
      }
    ]
  }
];
