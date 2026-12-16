export type ProjectCategory =
  | "Mobile and Enterprise Applications"
  | "Communication and Infrastructure"
  | "Open Source";

export type ProjectDepth = "detailed" | "summary";

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface ProjectCaseStudy {
  readonly slug: string;
  readonly index: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly organization: string;
  readonly status: string;
  readonly depth: ProjectDepth;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly overview: string;
  readonly problemOrPurpose?: string;
  readonly contribution?: string;
  readonly features?: readonly string[];
  readonly architecture?: readonly string[];
  readonly challengesAndSolutions?: readonly {
    readonly challenge: string;
    readonly solution: string;
  }[];
  readonly inProgressNote?: string;
  readonly links?: readonly ProjectLink[];
}

export const projectCategories: readonly {
  readonly id: string;
  readonly title: ProjectCategory;
  readonly description: string;
}[] = [
  {
    id: "mobile-enterprise",
    title: "Mobile and Enterprise Applications",
    description:
      "Production mobile, desktop, and enterprise applications delivered across media, commerce, education, operations, healthcare, and public-sector procurement.",
  },
  {
    id: "communication-infrastructure",
    title: "Communication and Infrastructure",
    description:
      "Real-time media engines, messaging apps, hiring platforms, and gated community software.",
  },
  {
    id: "open-source",
    title: "Open Source",
    description:
      "Published Flutter and Dart packages on pub.dev alongside CLI tooling in active development.",
  },
] as const;

export const projectCaseStudies: readonly ProjectCaseStudy[] = [
  // Mobile and Enterprise Applications
  {
    slug: "zebralearn-audiobook-streaming",
    index: "01",
    title: "Zebralearn Audiobook Streaming Application",
    category: "Mobile and Enterprise Applications",
    organization: "Zebralearn Pvt Ltd",
    status: "Organization project",
    depth: "detailed",
    summary:
      "Flutter mobile application work on Zebralearn app v4.0 and audiobook streaming experiences.",
    stack: ["Flutter", "Dart", "REST APIs"],
    overview:
      "Contributed to the Zebralearn mobile application (v4.0) with a focus on audiobook streaming workflows built with Flutter and Dart.",
    problemOrPurpose:
      "Delivering reliable mobile audiobook streaming and playback capabilities within the v4.0 release of the Zebralearn learning application.",
    contribution:
      "Developed Flutter application features for Zebralearn app v4.0 and audiobook streaming modules, integrating backend content APIs into mobile playback screens.",
    features: [
      "Audiobook streaming playback experience inside Zebralearn app v4.0.",
      "Mobile-first Flutter UI built for reading and audio learning flows.",
    ],
    architecture: [
      "Modular Flutter feature organization separating audio playback UI from API integration layers.",
    ],
  },
  {
    slug: "ecommerce-application",
    index: "02",
    title: "E-Commerce Application",
    category: "Mobile and Enterprise Applications",
    organization: "Papayacoders Pvt Ltd",
    status: "Organization project",
    depth: "summary",
    summary:
      "Mobile e-commerce application developed using Flutter during engineering tenure at Papayacoders Pvt Ltd.",
    stack: ["Flutter", "Dart", "REST APIs"],
    overview:
      "Built e-commerce mobile application workflows using Flutter as part of product delivery at Papayacoders Pvt Ltd.",
    contribution:
      "Implemented mobile e-commerce interfaces and backend API integrations using Flutter and Dart.",
  },
  {
    slug: "food-delivery-application",
    index: "03",
    title: "Food Delivery Application",
    category: "Mobile and Enterprise Applications",
    organization: "Papayacoders Pvt Ltd",
    status: "Organization project",
    depth: "summary",
    summary:
      "Flutter-based food delivery mobile application developed at Papayacoders Pvt Ltd.",
    stack: ["Flutter", "Dart", "Firebase", "REST APIs"],
    overview:
      "Developed food delivery application features in Flutter to support consumer ordering and delivery workflows.",
    contribution:
      "Built cross-platform mobile UI flows and API/Firebase integrations for food ordering and status updates.",
  },
  {
    slug: "online-testing-application",
    index: "04",
    title: "Online Testing Application",
    category: "Mobile and Enterprise Applications",
    organization: "Papayacoders Pvt Ltd",
    status: "Organization project",
    depth: "summary",
    summary:
      "Online examination and testing application engineered in Flutter at Papayacoders Pvt Ltd.",
    stack: ["Flutter", "Dart", "REST APIs"],
    overview:
      "Built mobile online testing and examination workflows in Flutter for structured learner assessments.",
    contribution:
      "Implemented assessment UI screens and backend API communication for test delivery.",
  },
  {
    slug: "billing-software",
    index: "05",
    title: "Billing Software",
    category: "Mobile and Enterprise Applications",
    organization: "Papayacoders Pvt Ltd",
    status: "Organization project",
    depth: "detailed",
    summary:
      "Windows desktop and web-oriented billing software developed at Papayacoders Pvt Ltd.",
    stack: ["Flutter", "Dart", "Windows Desktop", "Web"],
    overview:
      "Developed billing software supporting operational invoicing workflows across Windows desktop and web environments.",
    problemOrPurpose:
      "Providing dependable billing and operational software tailored to desktop and web business environments.",
    contribution:
      "Built multi-platform billing interfaces and application workflows spanning Windows desktop software and web delivery.",
    architecture: [
      "Cross-target application structure supporting desktop and web form layouts.",
    ],
  },
  {
    slug: "voter-management-application",
    index: "06",
    title: "Voter Management Application",
    category: "Mobile and Enterprise Applications",
    organization: "Papayacoders Pvt Ltd",
    status: "Organization project",
    depth: "summary",
    summary:
      "Voter management application built during engineering work at Papayacoders Pvt Ltd.",
    stack: ["Flutter", "Dart"],
    overview:
      "Contributed to voter management application development using Flutter at Papayacoders Pvt Ltd.",
    contribution:
      "Implemented structured mobile data-entry and management screens in Flutter.",
  },
  {
    slug: "dating-application",
    index: "07",
    title: "Dating Application",
    category: "Mobile and Enterprise Applications",
    organization: "Techdocklabs Pvt Ltd",
    status: "Organization project",
    depth: "summary",
    summary:
      "Mobile dating application developed with Flutter at Techdocklabs Pvt Ltd.",
    stack: ["Flutter", "Dart", "Firebase", "WebRTC"],
    overview:
      "Developed consumer mobile features for a dating application during tenure at Techdocklabs Pvt Ltd.",
    contribution:
      "Built Flutter client workflows and real-time communication integrations.",
  },
  {
    slug: "medical-care-application",
    index: "08",
    title: "Medical Care Application",
    category: "Mobile and Enterprise Applications",
    organization: "Techdocklabs Pvt Ltd",
    status: "Organization project",
    depth: "summary",
    summary:
      "Healthcare mobile application supporting medical care workflows at Techdocklabs Pvt Ltd.",
    stack: ["Flutter", "Dart", "REST APIs"],
    overview:
      "Contributed to a medical care mobile application built in Flutter at Techdocklabs Pvt Ltd.",
    contribution:
      "Developed patient-facing Flutter UI workflows and backend API integrations.",
  },
  {
    slug: "ongc-procurement-application",
    index: "09",
    title: "ONGC Procurement Application",
    category: "Mobile and Enterprise Applications",
    organization: "Enterprise",
    status: "In progress",
    depth: "detailed",
    summary:
      "Enterprise procurement workflow application for ONGC.",
    stack: ["Flutter", "Dart", "Enterprise APIs"],
    overview:
      "Enterprise procurement application focused on supporting structured ONGC procurement workflows.",
    problemOrPurpose:
      "Digitizing and structuring enterprise procurement processes in a reliable application interface.",
    contribution:
      "Worked on procurement workflow implementation and enterprise API integration.",
    architecture: [
      "Structured Flutter workflow screens designed around enterprise procurement steps and API communication.",
    ],
    inProgressNote:
      "Enterprise scope remains active; unfinished modules are not represented as completed or deployed.",
  },

  // Communication and Infrastructure
  {
    slug: "custom-rtc-engine",
    index: "10",
    title: "Custom RTC Engine",
    category: "Communication and Infrastructure",
    organization: "Techdocklabs Pvt Ltd",
    status: "Organization project",
    depth: "detailed",
    summary:
      "Real-time communication engineering and custom RTC engine work built with WebRTC.",
    stack: ["WebRTC", "Flutter", "Dart", "Signaling"],
    overview:
      "Engineered custom real-time communication infrastructure and WebRTC integration at Techdocklabs Pvt Ltd.",
    problemOrPurpose:
      "Supporting real-time audio/video and low-latency communication directly inside mobile application workflows without relying solely on off-the-shelf UI wrappers.",
    contribution:
      "Worked on custom RTC engine integration, WebRTC peer connection lifecycles, and client-side Flutter bindings.",
    architecture: [
      "WebRTC media and peer-connection layer separated from application UI state.",
      "Signaling and session lifecycle management designed for mobile network transitions.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Coordinating WebRTC peer session lifecycles cleanly with Flutter widget and app state transitions.",
        solution:
          "Isolated RTC session state from presentation widgets so connection handling stays deterministic.",
      },
    ],
  },
  {
    slug: "chatting-applications",
    index: "11",
    title: "Chatting Applications",
    category: "Communication and Infrastructure",
    organization: "Papayacoders Pvt Ltd",
    status: "Organization project",
    depth: "summary",
    summary:
      "Real-time messaging and chat application modules built using Flutter and Firebase.",
    stack: ["Flutter", "Dart", "Firebase"],
    overview:
      "Built real-time chat and messaging applications at Papayacoders Pvt Ltd using Flutter and Firebase.",
    contribution:
      "Implemented real-time message streams, conversation UI, and Firebase backend synchronization.",
  },
  {
    slug: "konnect-chatting-app",
    index: "12",
    title: "Konnect Chatting App",
    category: "Communication and Infrastructure",
    organization: "Freelance Development",
    status: "Freelance project",
    depth: "detailed",
    summary:
      "Real-time mobile chatting application delivered as a freelance Flutter engagement.",
    stack: ["Flutter", "Dart", "Firebase", "Real-Time Messaging"],
    overview:
      "Built the Konnect chatting application in Flutter to support real-time mobile messaging.",
    problemOrPurpose:
      "Delivering a responsive real-time messaging experience on mobile.",
    contribution:
      "Designed and implemented the Flutter client application, state management, and real-time backend integration.",
    architecture: [
      "Event-driven messaging UI connected to real-time backend data streams.",
    ],
  },
  {
    slug: "filmi-jobs-app",
    index: "13",
    title: "Filmi Jobs App",
    category: "Communication and Infrastructure",
    organization: "Freelance Development",
    status: "Freelance project",
    depth: "summary",
    summary:
      "Mobile application for job discovery built as a freelance Flutter project.",
    stack: ["Flutter", "Dart", "REST APIs"],
    overview:
      "Developed the Filmi Jobs mobile application in Flutter during freelance work.",
    contribution:
      "Built mobile application screens and backend API integration for job workflows.",
  },
  {
    slug: "roha-society-app",
    index: "14",
    title: "Roha Society Gated Community App",
    category: "Communication and Infrastructure",
    organization: "Freelance Development",
    status: "Freelance project",
    depth: "summary",
    summary:
      "Gated community mobile application developed for Roha Society as a freelance project.",
    stack: ["Flutter", "Dart", "Firebase", "REST APIs"],
    overview:
      "Built the Roha Society gated community application in Flutter to support residential community workflows.",
    contribution:
      "Implemented Flutter mobile screens and backend/Firebase integrations for community operations.",
  },

  // Open Source
  {
    slug: "validation-helper",
    index: "15",
    title: "validation_helper",
    category: "Open Source",
    organization: "Open Source (pub.dev)",
    status: "Published on pub.dev",
    depth: "detailed",
    summary:
      "Flutter package providing ready-to-use validation functions for common input fields including phone numbers, pin codes, names, and passwords.",
    stack: ["Dart", "Flutter", "Form Validation"],
    overview:
      "A lightweight Flutter utility package offering reusable form field validator functions for common user inputs.",
    problemOrPurpose:
      "Eliminating repetitive regex and input-validation boilerplate across Flutter TextFormField widgets.",
    contribution:
      "Authored, documented, and published the package to pub.dev with public source on GitHub.",
    features: [
      "Built-in validators for email addresses, phone numbers, pin codes, names, and passwords.",
      "Direct compatibility with standard Flutter Form and TextFormField validator callbacks.",
    ],
    architecture: [
      "Pure Dart validation functions packaged for zero-friction drop-in reuse across Flutter forms.",
    ],
    links: [
      {
        label: "View on pub.dev",
        href: "https://pub.dev/packages/validation_helper",
        external: true,
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/harshitAmar/validation_helper",
        external: true,
      },
    ],
  },
  {
    slug: "custom-button-library",
    index: "16",
    title: "custom_button_library",
    category: "Open Source",
    organization: "Open Source (pub.dev)",
    status: "Published on pub.dev",
    depth: "detailed",
    summary:
      "Flexible and customizable Flutter button library supporting primary, outline, gradient, and icon button variants.",
    stack: ["Flutter", "Dart", "UI Components"],
    overview:
      "A reusable Flutter UI package providing consistent, customizable button components across multiple visual variants.",
    problemOrPurpose:
      "Standardizing button variants and styling options across Flutter applications without duplicating widget code.",
    contribution:
      "Designed, built, and published the package to pub.dev with source code hosted on GitHub.",
    features: [
      "Supports primary, outline, gradient, and icon button variants.",
      "Customizable sizing, spacing, and visual styling parameters.",
    ],
    architecture: [
      "Shared button foundation wrapped by variant-specific constructors for consistent interaction behavior.",
    ],
    links: [
      {
        label: "View on pub.dev",
        href: "https://pub.dev/packages/custom_button_library",
        external: true,
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/harshitAmar/custom_button_library",
        external: true,
      },
    ],
  },
  {
    slug: "text-field-custom",
    index: "17",
    title: "text_field_custom",
    category: "Open Source",
    organization: "Open Source (pub.dev)",
    status: "Published on pub.dev",
    depth: "detailed",
    summary:
      "Customizable wrapper around Flutter TextFormField designed for streamlined form field reuse.",
    stack: ["Flutter", "Dart", "Form UI"],
    overview:
      "A Flutter UI utility package wrapping TextFormField with streamlined configuration for common form inputs.",
    problemOrPurpose:
      "Reducing repeated InputDecoration, controller, and styling boilerplate when building form-heavy Flutter screens.",
    contribution:
      "Implemented and published the package on pub.dev alongside public GitHub repository maintenance.",
    features: [
      "Configurable wrapper around Flutter TextFormField.",
      "Simplified defaults for consistent form input presentation.",
    ],
    links: [
      {
        label: "View on pub.dev",
        href: "https://pub.dev/packages/text_field_custom",
        external: true,
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/harshitAmar/text_field_custom",
        external: true,
      },
    ],
  },
  {
    slug: "provider-cli",
    index: "18",
    title: "provider_cli",
    category: "Open Source",
    organization: "Open Source (pub.dev)",
    status: "Published on pub.dev",
    depth: "detailed",
    summary:
      "Flutter architecture generator CLI with Provider state management, dependency injection, and modular folder structure.",
    stack: ["Dart", "Flutter", "Provider", "Dependency Injection", "CLI"],
    overview:
      "A command-line scaffolding tool for generating modular Flutter architectures configured with Provider and dependency injection.",
    problemOrPurpose:
      "Speeding up Flutter project initialization and feature creation while enforcing consistent modular structure across teams.",
    contribution:
      "Created and published the CLI package on pub.dev and maintained its source repository on GitHub.",
    features: [
      "Generates modular Flutter project and feature directory structures.",
      "Pre-wires Provider state management and dependency injection setup.",
    ],
    architecture: [
      "Dart CLI command runner generating opinionated, feature-first Flutter layers.",
    ],
    links: [
      {
        label: "View on pub.dev",
        href: "https://pub.dev/packages/provider_cli",
        external: true,
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/harshitAmar/provider_cli",
        external: true,
      },
    ],
  },
  {
    slug: "bloc-cli",
    index: "19",
    title: "bloc_cli",
    category: "Open Source",
    organization: "Open Source",
    status: "In development",
    depth: "detailed",
    summary:
      "CLI scaffolding tool for generating BLoC-based Flutter application architecture (currently in development).",
    stack: ["Dart", "Flutter", "BLoC", "CLI"],
    overview:
      "An architecture scaffolding CLI aimed at automating BLoC-pattern boilerplate and modular folder generation for Flutter projects.",
    problemOrPurpose:
      "Providing the same consistent feature-scaffolding workflow available in provider_cli for teams adopting BLoC state management.",
    contribution:
      "Designing and building CLI generation templates for BLoC-structured Flutter applications.",
    inProgressNote:
      "Currently in development; public pub.dev release for bloc_cli is not yet verified.",
  },
] as const;

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projectCaseStudies.find((project) => project.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): readonly ProjectCaseStudy[] {
  return projectCaseStudies.filter((project) => project.category === category);
}
