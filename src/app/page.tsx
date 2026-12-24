import Image from "next/image";

/**
 * Starter placeholder. This is NOT the CampusFlow dashboard.
 * The application UI is built during the workshop — start with step 1.1 in prompts/BUILD_PROMPTS.md.
 */
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <Image
        src="/assets/logos/campusflow-logo.svg"
        alt="CampusFlow"
        width={334}
        height={64}
        priority
        className="h-10 w-auto self-start dark:hidden"
      />
      <Image
        src="/assets/logos/campusflow-logo-dark.svg"
        alt="CampusFlow"
        width={334}
        height={64}
        priority
        className="hidden h-10 w-auto self-start dark:block"
      />
      <h1 className="font-display text-3xl font-semibold tracking-tight">
        The workshop starts here.
      </h1>
      <p className="max-w-prose text-muted-foreground">
        This repository holds the tools, research and assets you need to build
        CampusFlow. Open <code className="font-mono text-sm">prompts/BUILD_PROMPTS.md</code>{" "}
        and work through the steps in order.
      </p>
    </main>
  );
}
