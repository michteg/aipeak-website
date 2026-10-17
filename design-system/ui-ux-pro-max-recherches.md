## UI Pro Max Stack Guidelines
**Stack:** threejs | **Query:** 3d scene performance mobile fallback
**Source:** stacks/threejs.csv | **Found:** 6 results

### Result 1
- **Category:** Responsive
- **Guideline:** Touch Events for Mobile Interaction
- **Description:** Add touchstart and touchmove listeners alongside mouse events so the scene remains interactive on mobile. Normalize touch coordinates to the same NDC range as mouse events and pass passive:false on touchmove if you call preventDefault.
- **Do:** Handle both mouse and touch input for any interactive 3D scene
- **Don't:** Add only mouse event listeners and leave touch users with no interaction
- **Code Good:** canvas.addEventListener('touchmove', e => { e.preventDefault(); const t = e.touches[0]; mouse.x = (t.clientX / canvas.clientWidth) * 2 - 1; mouse.y = -(t.clientY / canvas.clientHeight) * 2 + 1; }, { passive: false }); canvas.addEventListener('touchstart', e => { e.preventDefault(); }, { passive: false });
- **Code Bad:** canvas.addEventListener('mousemove', handleMouse); // touch events unhandled — mobile users get no interaction
- **Severity:** Medium
- **Docs URL:** https://developer.mozilla.org/en-US/docs/Web/API/Touch_events
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

### Result 2
- **Category:** Particles
- **Guideline:** Particle Count Ceiling
- **Description:** Start particle systems at 1000–3000 particles. Beyond 50000 causes sustained frame drops on mid-range mobile. Always test on a real device before increasing the count — desktop and mobile GPU performance ratios can be 10:1.
- **Do:** Start at 3000 particles and profile on actual mobile hardware before raising the limit
- **Don't:** Set particle count at 100000 or higher without any mobile profiling
- **Code Good:** const COUNT = 3000; // safe mobile baseline — profile before going higher const pos = new Float32Array(COUNT * 3);
- **Code Bad:** const COUNT = 150000; // 60fps on desktop — 8fps on a mid-range Android phone
- **Severity:** High
- **Docs URL:** https://threejs.org/docs/#api/en/objects/Points
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

### Result 3
- **Category:** Setup
- **Guideline:** Single Renderer Per Page
- **Description:** Create one WebGLRenderer instance for the lifetime of the page. Multiple renderers compete for the browser GPU context limit (8–16 contexts) and cause context-lost errors especially on mobile.
- **Do:** Reuse a single renderer and swap scene content instead of recreating the renderer
- **Don't:** Create a new renderer on each component mount or scene transition
- **Code Good:** const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); renderer.setSize(canvas.clientWidth, canvas.clientHeight); // renderer lives for the page lifetime
- **Code Bad:** function showScene() { const renderer = new THREE.WebGLRenderer(); document.body.appendChild(renderer.domElement); } showScene(); showScene(); // two GPU contexts — crashes on mobile
- **Severity:** Critical
- **Docs URL:** https://threejs.org/docs/#api/en/renderers/WebGLRenderer
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

### Result 4
- **Category:** Production
- **Guideline:** GLTFLoader with scene traverse
- **Description:** Load 3D models using GLTFLoader and traverse gltf.scene to configure castShadow receiveShadow and material overrides on all child Mesh nodes. Calling scene.add(gltf.scene) alone silently skips all shadow and material configuration.
- **Do:** Use GLTFLoader and traverse the entire gltf.scene graph to set up shadows and materials on every Mesh child
- **Don't:** Load a GLTF model and pass gltf.scene directly to scene.add without traversing child meshes
- **Code Good:** import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'; const loader = new GLTFLoader(); loader.load('model.glb', gltf => { gltf.scene.traverse(child => { if (child.isMesh) { child.castShadow = true; child.receiveShadow = true; } }); scene.add(gltf.scene); });
- **Code Bad:** loader.load('model.glb', gltf => { scene.add(gltf.scene); // shadows and material setup silently skipped on all children });
- **Severity:** Medium
- **Docs URL:** https://threejs.org/docs/#examples/en/loaders/GLTFLoader
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-09-26

### Result 5
- **Category:** Setup
- **Guideline:** Custom Drag Orbit Fallback
- **Description:** When OrbitControls cannot be loaded implement spherical orbit using mousedown/mousemove/mouseup. The key is rotating in spherical coordinates so both horizontal AND vertical drag work correctly.
- **Do:** Rotate camera in spherical coordinates so both axes respond correctly to drag
- **Don't:** Move camera.position.x directly — vertical drag is silently ignored and the orbit is incorrect
- **Code Good:** let dragging = false; let prev = { x: 0, y: 0 }; const radius = camera.position.length(); let theta = 0; let phi = Math.PI / 2; canvas.addEventListener('mousedown', () => dragging = true); canvas.addEventListener('mouseup', () => dragging = false); canvas.addEventListener('mousemove', e => { if (!dragging) return; theta -= (e.clientX - prev.x) * 0.005; phi = Math.max(0.1, Math.min(Math.PI - 0.1, phi - (e.clientY - prev.y) * 0.005)); camera.position.set(radius * Math.sin(phi) * Math.sin(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.cos(theta)); camera.lookAt(scene.position); prev = { x: e.clientX, y: e.clientY }; });
- **Code Bad:** let dragging = false; let prev = { x: 0, y: 0 }; canvas.addEventListener('mousemove', e => { if (!dragging) return; camera.position.x += (e.clientX - prev.x) * 0.005; camera.lookAt(scene.position); prev = { x: e.clientX, y: e.clientY }; }); // BUG: Y-drag ignored; orbit is a horizontal slide not a sphere
- **Severity:** High
- **Docs URL:** https://threejs.org/docs/#examples/en/controls/OrbitControls
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

### Result 6
- **Category:** Performance
- **Guideline:** FogExp2 for Depth and Far Culling
- **Description:** Use scene.fog to create atmospheric depth. As a secondary benefit objects that disappear into fog before the far plane stop contributing to draw calls — useful in scenes with large view distances.
- **Do:** Add FogExp2 to scenes with view distances above 100 units for both visual atmosphere and implicit far culling
- **Don't:** Ignore fog in scenes with far:1000+ and many distant objects that contribute tiny pixels per draw call
- **Code Good:** scene.fog = new THREE.FogExp2(0x0a0a0a, 0.02); // exponential — density feels more natural than linear
- **Code Bad:** // far: 2000 with no fog — hundreds of distant objects too small to see still cost draw calls per frame
- **Severity:** Low
- **Docs URL:** https://threejs.org/docs/#api/en/scenes/FogExp2
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

## UI Pro Max Search Results
**Domain:** landing | **Query:** hero social-proof consultation booking
**Source:** landing.csv | **Found:** 3 results

### Result 1
- **Pattern ID:** hero-testimonials-cta
- **Pattern Name:** Hero + Testimonials + CTA
- **Aliases:** Conversion-Optimized + Social Proof|Feature-Rich + Social Proof|Feature-Rich Showcase + Social Proof|Hero-Centric + Social Proof|Minimal & Direct + Social Proof|Social Proof + Conversion|Social Proof + Feature-Rich|Social Proof-Focused|Social Proof-Focused + Conversion|Social Proof-Focused + Feature...
- **Keywords:** hero, testimonials, social-proof, social-proof-focused, social proof focused, trust, reviews, cta, carousel accessibility, keyboard accessible carousel, pause auto rotation, reduced motion final state
- **Section Order:** Hero > Problem statement > Solution overview > Testimonials carousel > CTA
- **Primary CTA Placement:** Hero (sticky) + Post-testimonials
- **Color Strategy:** Hero: Brand color. Testimonials: Light bg #F5F5F5. Quotes: Italic, muted color #666. CTA: Vibrant
- **Conversion Optimization:** Social proof before CTA. Use a concise set of verified testimonials with photo, name, and role. CTA after social proof. Provide previous/next and pause controls; stop rotation on focus, hover, and reduced motion; announce slide position. Previous/next buttons and keyboard controls must expose every ...

### Result 2
- **Pattern ID:** newsletter-content-first
- **Pattern Name:** Newsletter / Content First
- **Aliases:** 
- **Keywords:** newsletter, content, writer, blog, subscribe, minimal & direct, minimal-direct, verified subscriber count, dated social proof
- **Section Order:** Hero (Value Prop + Form) > Recent Issues/Archives > Social Proof (Subscriber count) > About Author
- **Primary CTA Placement:** Hero inline form + Sticky header form
- **Color Strategy:** Minimalist. Paper-like background. Text focus. Accent color for Subscribe.
- **Conversion Optimization:** Keep the form to the fields actually required and link to a sample issue. Show a subscriber count only when it is current, verified, and dated; otherwise use qualitative social proof.

### Result 3
- **Pattern ID:** product-review-ratings-focused
- **Pattern Name:** Product Review/Ratings Focused
- **Aliases:** 
- **Keywords:** reviews, ratings, testimonials, social-proof, social-proof-focused, stars
- **Section Order:** Hero (product + aggregate rating) > Rating breakdown > Individual reviews > Buy/CTA
- **Primary CTA Placement:** After reviews summary + Buy button alongside reviews
- **Color Strategy:** Trust colors. Star ratings gold. Verified badge green. Review sentiment colors.
- **Conversion Optimization:** User-generated content builds trust. Show verified purchases. Filter by rating. Respond to negative reviews.

## UI Pro Max Search Results
**Domain:** gsap | **Query:** scroll reveal stagger
**Source:** motion.csv | **Found:** 3 results

### Result 1
- **Category:** Stagger List
- **Intensity Tier:** Complex
- **Trigger:** load or scroll
- **Duration:** 400-700ms
- **Easing:** expo.out
- **GSAP Snippet:** const split = new SplitText(headline, { type: 'chars' }); gsap.from(split.chars, { opacity: 0, y: 20, rotateX: -40, duration: 0.6, stagger: 0.015, ease: 'expo.out' });
- **Framework Notes:** SplitText is included with GSAP 3.13+; register it before use, review the current GSAP license, and keep a plain-text fade fallback; Use gsap.matchMedia('(prefers-reduced-motion: reduce)') to skip character motion and render the readable final state immediately
- **Do:** Revert SplitText on unmount/cleanup (split.revert()) to restore original text nodes for accessibility tools
- **Don't:** Don't split-animate long paragraphs; reserve for short headlines (under ~8 words)
- **Performance Notes:** Splitting text creates one element per character; keep it to headline-length copy only for DOM size

### Result 2
- **Category:** Scroll Reveal
- **Intensity Tier:** Subtle
- **Trigger:** scroll (viewport enter)
- **Duration:** 300-400ms
- **Easing:** power1.out
- **GSAP Snippet:** gsap.from(el, { opacity: 0, y: 12, duration: 0.35, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
- **Framework Notes:** Requires the ScrollTrigger plugin registered once via gsap.registerPlugin(ScrollTrigger); Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately
- **Do:** Keep the y offset small (8-16px) so it reads as a fade, not a slide
- **Don't:** Don't reveal below-the-fold content needed for SEO/crawlers as invisible-by-default without a no-JS fallback
- **Performance Notes:** toggleActions 'play none none reverse' avoids re-triggering on every scroll direction change

### Result 3
- **Category:** Stagger List
- **Intensity Tier:** Subtle
- **Trigger:** load or scroll
- **Duration:** 250-350ms
- **Easing:** power1.out
- **GSAP Snippet:** gsap.from('.list-item', { opacity: 0, y: 8, duration: 0.3, stagger: 0.03 });
- **Framework Notes:** Select items with a stable class/data-attribute (not array index) so re-renders in React don't break targeting; Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately
- **Do:** Keep per-item stagger delay small (0.02-0.04s) for lists longer than 10 items
- **Don't:** Don't stagger by more than 0.1s per item on long lists; total reveal time becomes sluggish
- **Performance Notes:** For virtualized lists, only animate items currently mounted in the DOM

## UI Pro Max Search Results
**Domain:** ux | **Query:** reduced motion
**Source:** ux-guidelines.csv | **Found:** 3 results

### Result 1
- **Category:** Animation
- **Issue:** Reduced Motion
- **Platform:** All
- **Description:** Respect user's motion preferences
- **Do:** Check prefers-reduced-motion media query
- **Don't:** Ignore accessibility motion settings
- **Code Example Good:** @media (prefers-reduced-motion: reduce)
- **Code Example Bad:** No motion query check
- **Severity:** High

### Result 2
- **Category:** Animation
- **Issue:** Excessive Motion
- **Platform:** All
- **Description:** Too many animations cause distraction and motion sickness
- **Do:** Animate 1-2 key elements per view maximum
- **Don't:** Animate everything that moves
- **Code Example Good:** Single hero animation
- **Code Example Bad:** animate-bounce on 5+ elements
- **Severity:** High

### Result 3
- **Category:** Accessibility
- **Issue:** Motion Sensitivity
- **Platform:** All
- **Description:** Parallax/Scroll-jacking causes nausea
- **Do:** Honor prefers-reduced-motion and present the final readable state without parallax or scroll-jacking
- **Don't:** Force scroll effects
- **Code Example Good:** @media (prefers-reduced-motion)
- **Code Example Bad:** ScrollTrigger.create()
- **Severity:** High

## UI Pro Max Stack Guidelines
**Stack:** nextjs | **Query:** image optimization lazy loading
**Source:** stacks/nextjs.csv | **Found:** 4 results

### Result 1
- **Category:** Images
- **Guideline:** Use next/image for optimization
- **Description:** Automatic image optimization and lazy loading
- **Do:** <Image> component for all images
- **Don't:** <img> tags directly
- **Code Good:** <Image src={} alt={} width={} height={}>
- **Code Bad:** <img src={}/>
- **Severity:** High
- **Docs URL:** https://nextjs.org/docs/app/building-your-application/optimizing/images
- **Applies To:** nextjs 16.2
- **Status:** active
- **Verified At:** 2026-08-13

### Result 2
- **Category:** Routing
- **Guideline:** Handle loading states
- **Description:** Use loading.tsx for route loading UI
- **Do:** loading.tsx alongside page.tsx
- **Don't:** Manual loading state management
- **Code Good:** app/dashboard/loading.tsx
- **Code Bad:** useState for loading in page
- **Severity:** Medium
- **Docs URL:** https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming
- **Applies To:** nextjs 16.2
- **Status:** active
- **Verified At:** 2026-08-13

### Result 3
- **Category:** Images
- **Guideline:** Use priority for LCP images
- **Description:** Mark above-fold images as priority
- **Do:** priority prop on hero images
- **Don't:** All images with priority
- **Code Good:** <Image priority src={hero}/>
- **Code Bad:** <Image priority/> on every image
- **Severity:** Medium
- **Docs URL:** 
- **Applies To:** nextjs 16.2
- **Status:** active
- **Verified At:** 2026-08-13

### Result 4
- **Category:** Images
- **Guideline:** Configure remote image domains
- **Description:** Whitelist external image sources
- **Do:** remotePatterns in next.config.js
- **Don't:** Allow all domains
- **Code Good:** remotePatterns: [{ hostname: 'cdn.example.com' }]
- **Code Bad:** domains: ['*']
- **Severity:** High
- **Docs URL:** https://nextjs.org/docs/app/api-reference/components/image#remotepatterns
- **Applies To:** nextjs 16.2
- **Status:** active
- **Verified At:** 2026-08-13

