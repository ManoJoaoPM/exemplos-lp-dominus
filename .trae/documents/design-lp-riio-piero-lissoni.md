# RIIO by Piero Lissoni - Design Document

## 1. Product Overview
Landing page premium para o empreendimento RIIO by Piero Lissoni na Barra da Tijuca. Design focado em transmitir exclusividade, design italiano e vista permanente para o mar através de uma experiência visual cinematográfica e interações sofisticadas.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Visitor | No registration required | Browse all content, interact with 3D elements, submit lead form |
| Lead | WhatsApp form submission | Receive exclusive content, priority contact from sales team |

### 2.2 Feature Module
**Landing page RIIO consists of the following main sections:**
1. **Cinematographic Hero**: Full-screen video background with parallax text animation
2. **Interactive Ocean View**: 3D scene showing permanent ocean view simulation
3. **Architectural Showcase**: Scroll-triggered 3D building reveal with material transitions
4. **Portfolio Gallery**: Immersive gallery with WebGL transitions between project images
5. **Lead Capture**: Floating WhatsApp widget with animated micro-interactions

### 2.3 Page Details
| Page Section | Module Name | Feature description |
|--------------|-------------|---------------------|
| Hero Section | Video Background | Auto-playing muted video of ocean waves with overlay text animation. Parallax scrolling effect on headline text. |
| Hero Section | Headline Animation | Typewriter effect revealing "O único terreno frente ao mar da Barra que ainda vai ser construído" with ocean sound on hover. |
| Interactive Ocean | 3D Scene | Three.js scene showing animated ocean waves with realistic lighting. User can rotate camera around fixed viewpoint showing permanent ocean perspective. |
| Building Reveal | Scroll Animation | As user scrolls, building emerges from ground with material shader transitions showing concrete, glass and wood textures. |
| Gallery | WebGL Transitions | Image gallery with morphing transitions between project photos using displacement shaders. |
| Navigation | Progress Indicator | Vertical progress bar showing scroll position with ocean wave animation. |
| CTA | Floating Widget | WhatsApp button with pulse animation and tooltip showing "Fale com especialista". |

## 3. Core Process
**User Flow:**
1. User lands on page with full-screen ocean video playing automatically
2. Parallax headline reveals as user scrolls down
3. Interactive 3D ocean scene becomes visible with camera controls
4. Building architecture reveals through scroll-triggered animation
5. Gallery showcases project with smooth WebGL transitions
6. WhatsApp CTA follows user with subtle animations
7. Final lead capture form with ocean-themed micro-interactions

```mermaid
graph TD
  A[Cinematographic Hero] --> B[Interactive Ocean View]
  B --> C[Architectural Showcase]
  C --> D[Portfolio Gallery]
  D --> E[Lead Capture Form]
  E --> F[WhatsApp Contact]
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary Colors**: Deep ocean blue (#0A1628), Pearl white (#F8F9FA), Gold accent (#D4AF37)
- **Typography**: Playfair Display for headlines (elegant serif), Inter for body text (clean sans-serif)
- **Visual Effects**: Glass morphism for overlays, particle systems for ocean spray, chromatic aberration on hover
- **Button Style**: Rounded corners with gradient overlays, subtle glow on hover
- **Layout**: Full-width sections with asymmetric content placement, generous whitespace

### 4.2 Page Design Overview
| Section | Module Name | UI Elements |
|-----------|-------------|-------------|
| Hero | Video Container | Full-screen video with CSS blur overlay, gradient mask bottom, floating text with text-shadow |
| Ocean Scene | 3D Canvas | WebGL canvas with ocean shader, realistic wave animation, HDR environment mapping |
| Building | Architecture Reveal | Three.js model with PBR materials, scroll-based camera movement, lighting changes |
| Gallery | Image Grid | Masonry layout with hover zoom, displacement shader transitions, lazy loading |
| Forms | Input Fields | Glass morphism effect, animated labels, ocean wave input validation |

### 4.3 Responsiveness
- **Desktop-first approach**: Optimized for 1920x1080 and larger displays
- **Mobile adaptation**: Simplified 3D scenes, touch-friendly gallery swipes
- **Performance**: Progressive enhancement with fallback to 2D animations on lower-end devices

### 4.4 3D Scene Guidance
**Ocean Environment:**
- **HDRI**: Coastal sunset environment map for realistic reflections
- **Lighting**: Directional light simulating golden hour, ambient occlusion for depth
- **Camera**: Fixed orbit controls, smooth damping, constrained to show optimal ocean view
- **Materials**: Ocean surface with normal maps, foam particles, subsurface scattering
- **Post-processing**: Bloom for sun reflections, depth of field for cinematic look, color grading for warm tones
- **Performance**: LOD system for ocean geometry, texture atlasing for particles