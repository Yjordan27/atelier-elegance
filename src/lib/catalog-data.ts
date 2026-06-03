
import { MainCategory } from "./types";

export const CATALOG_DATA: MainCategory[] = [
  {
    id: 'uniformes-escolares',
    name: 'Uniformes Escolares',
    description: 'Especialistas en la identidad institucional de los mejores colegios. Confección de gala, diario y deportiva.',
    imageUrl: 'https://picsum.photos/seed/school-main/800/600',
    imageHint: 'school students uniforms',
    subCategories: [
      {
        id: 'ietec',
        name: 'Colegio IETEC',
        description: 'Catálogo oficial para el Instituto Técnico Industrial. Prendas diseñadas para la durabilidad y el orgullo técnico.',
        imageUrl: 'https://picsum.photos/seed/ietec-logo/600/400',
        imageHint: 'technical school',
        fabrics: [
          {
            id: 'f1',
            name: 'Casimir IETEC Azul',
            description: 'Tela de alta torsión, resistente a las arrugas y al desgaste diario.',
            imageUrl: 'https://picsum.photos/seed/fabric-blue/300/300',
            imageHint: 'dark blue fabric'
          },
          {
            id: 'f2',
            name: 'Piqué Blanco IETEC',
            description: 'Algodón 100% transpirable con tecnología de solidez de color.',
            imageUrl: 'https://picsum.photos/seed/fabric-white/300/300',
            imageHint: 'white cotton fabric'
          }
        ],
        items: [
          {
            id: 'ietec-gala',
            title: 'Uniforme de Gala Masculino/Femenino',
            description: 'Conjunto completo de gala con blazer bordado y terminaciones a mano.',
            imageUrl: 'https://picsum.photos/seed/ietec-gala/600/800',
            imageHint: 'gala uniform',
            category: 'Uniformes'
          },
          {
            id: 'ietec-diario',
            title: 'Uniforme de Diario Tradicional',
            description: 'Pantalón/falda en casimir y camisa/blusa institucional.',
            imageUrl: 'https://picsum.photos/seed/ietec-daily/600/800',
            imageHint: 'daily uniform',
            category: 'Uniformes'
          }
        ]
      },
      {
        id: 'scipion',
        name: 'Colegio Scipion',
        description: 'Elegancia y distinción para el Colegio Scipion. Catálogo completo de prendas de alta calidad.',
        imageUrl: 'https://picsum.photos/seed/scipion-main/600/400',
        imageHint: 'luxury school',
        fabrics: [
          {
            id: 'f3',
            name: 'Lana Gris Scipion',
            description: 'Mezcla de lana premium para un acabado sofisticado y térmico.',
            imageUrl: 'https://picsum.photos/seed/fabric-gray/300/300',
            imageHint: 'gray wool fabric'
          }
        ],
        items: [
          {
            id: 'scipion-blazer',
            title: 'Blazer de Gala Scipion',
            description: 'Chaqueta institucional con forro satinado y botones dorados grabados.',
            imageUrl: 'https://picsum.photos/seed/scipion-blazer/600/800',
            imageHint: 'school blazer',
            category: 'Uniformes'
          }
        ]
      },
      {
        id: 'mauxi',
        name: 'Colegio Mauxi',
        description: 'Catálogo exclusivo para el Colegio María Auxiliadora. Respetando la tradición y el diseño clásico.',
        imageUrl: 'https://picsum.photos/seed/mauxi-main/600/400',
        imageHint: 'convent school',
        fabrics: [
          {
            id: 'f4',
            name: 'Poliéster Mauxi Antifluidos',
            description: 'Tela repelente a líquidos, ideal para la jornada escolar activa.',
            imageUrl: 'https://picsum.photos/seed/fabric-check/300/300',
            imageHint: 'checkered pattern'
          }
        ],
        items: [
          {
            id: 'mauxi-jardinera',
            title: 'Jardinera Mauxi Primaria',
            description: 'Diseño icónico con cuadros institucionales y tirantes ajustables.',
            imageUrl: 'https://picsum.photos/seed/mauxi-dress/600/800',
            imageHint: 'girl uniform dress',
            category: 'Uniformes'
          }
        ]
      }
    ]
  },
  {
    id: 'gala-eventos',
    name: 'Gala y Eventos',
    description: 'Vestidos y trajes a medida para momentos memorables. Alta costura artesanal.',
    imageUrl: 'https://picsum.photos/seed/gala-main/800/600',
    imageHint: 'evening gown fashion',
    subCategories: [
      {
        id: 'noche-estelar',
        name: 'Colección Noche Estelar',
        description: 'Diseños que brillan por su cuenta. Telas importadas y detalles finos.',
        imageUrl: 'https://picsum.photos/seed/night-collection/600/400',
        imageHint: 'luxury fashion',
        fabrics: [
          {
            id: 'f5',
            name: 'Seda Italiana',
            description: 'Suavidad extrema y brillo natural para caídas espectaculares.',
            imageUrl: 'https://picsum.photos/seed/silk-fabric/300/300',
            imageHint: 'silk textile'
          }
        ],
        items: [
          {
            id: 'v-seda-real',
            title: 'Vestido "Seda Real"',
            description: 'Una pieza única en seda azul profundo con pedrería fina.',
            imageUrl: 'https://picsum.photos/seed/silk-dress/600/800',
            imageHint: 'blue silk dress',
            category: 'Vestidos'
          }
        ]
      }
    ]
  }
];
