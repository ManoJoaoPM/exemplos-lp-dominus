# Jardim da Hípica - Design Document

## 1. Product Overview
Landing page inovadora para o Jardim da Hípica em São Paulo. Design baseado em conceito de "cidade-jardim" com interface orgânica inspirada na natureza, utilizando biophilic design e interações fluidas que simulam elementos naturais.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Visitor | No registration required | Explore organic interface, interact with natural elements, access all content |
| Lead | WhatsApp form submission | Receive personalized content, priority scheduling for visits |

### 2.2 Feature Module
**Landing page Jardim da Hípica consists of the following main sections:**
1. **Living Garden Hero**: Interactive botanical scene with real plant growth simulation
2. **Organic Navigation**: Fluid menu system inspired by tree branches and leaves
3. **Water Flow Gallery**: Image gallery with liquid transitions and ripple effects
4. **Breathing Forms**: Contact forms with organic animations responding to user input
5. **Seasonal Color System**: Dynamic color palette that shifts based on time of day

### 2.3 Page Details
| Page Section | Module Name | Feature description |
|--------------|-------------|---------------------|
| Garden Hero | Botanical Animation | Real-time growing plants using L-systems, interactive leaves that respond to mouse movement with physics simulation. |
| Hero Section | Particle System | Pollen particles floating in air, creating natural depth and movement. Wind effect based on mouse position. |
| Navigation | Organic Menu | Branch-like navigation that grows and branches out on hover, leaf-shaped menu items with spring physics. |
| Gallery | Water Transitions | Image transitions using WebGL liquid shaders, ripple effects on click, flowing water sound feedback. |
| Forms | Living Inputs | Input fields with growing vine borders, flowers blooming on focus, organic validation animations. |
| Color System | Dynamic Palette | Colors shift from morning greens to sunset oranges based on actual time, creating living interface. |
| CTA | Natural Elements | WhatsApp button styled as seed pod that opens with smooth animation revealing contact option. |

## 3. Core Process
**User Flow:**
1. User enters page greeted by living garden scene with growing plants
2. Mouse movement creates wind effects on leaves and pollen particles
3. Organic navigation branches out smoothly as user explores
4. Gallery images transition like water flowing between frames
5. Contact forms bloom and grow as user interacts
6. Entire interface breathes with natural timing and seasonal colors
7. Final CTA appears as natural element integration

```mermaid
graph TD
  A[Living Garden Hero] --> B[Organic Navigation]
  B --> C[Water Flow Gallery]
  C --> D[Breathing Forms]
  D --> E[Natural CTA Elements]
  E --> F[WhatsApp Integration]
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary Colors**: Forest green (#2D5016), Earth brown (#8B4513), Sky blue (#87CEEB), Sunset orange (#FF6B35)
- **Typography**: Cormorant Garamond for headlines (organic serif), Source Sans Pro for body (humanist sans-serif)
- **Visual Effects**: Organic shapes with bezier curves, natural textures, growth animations
- **Button Style**: Organic rounded forms inspired by seeds and leaves, gradient transitions
- **Layout**: Asymmetric grid inspired by natural patterns, generous breathing room

### 4.2 Page Design Overview
| Section | Module Name | UI Elements |
|-----------|-------------|-------------|
| Garden | Plant System | WebGL plant growth simulation with L-systems, interactive leaves with wind physics, seasonal color transitions |
| Navigation | Branch Menu | SVG-based growing branches, spring physics for menu expansion, leaf-shaped hover states |
| Gallery | Liquid Transitions | WebGL shader for water-like image transitions, ripple effects on user interaction, natural easing curves |
| Forms | Organic Inputs | Growing vine borders, blooming flower animations on focus, natural validation feedback with butterflies |
| Particles | Natural Elements | Floating pollen, falling leaves, water droplets with realistic physics and lighting |

### 4.3 Responsiveness
- **Desktop-first approach**: Optimized for immersive experience on larger screens
- **Mobile adaptation**: Simplified organic elements, touch-friendly natural interactions
- **Performance**: Progressive enhancement with CSS fallbacks for complex WebGL effects

### 4.4 3D Scene Guidance
**Garden Environment:**
- **HDRI**: Forest clearing environment map with soft natural lighting
- **Lighting**: Soft diffused lighting simulating filtered sunlight through leaves, dynamic shadows
- **Camera**: Gentle swaying motion mimicking breeze, smooth transitions between sections
- **Materials**: Organic surfaces with subsurface scattering for leaves, bark textures with normal mapping
- **Post-processing**: Subtle bloom for sunlight filtering, depth of field for focus on interactive elements, color grading for natural tones
- **Performance**: LOD for plant geometry, instanced rendering for particle systems, texture compression for organic materials