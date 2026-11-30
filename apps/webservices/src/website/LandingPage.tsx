import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { config } from "@sharpnr/env";
import { Button, WebsiteHeader, WebsiteHero } from "@sharpnr/ui";
import { usePublicCurrentUser } from "@/api/publicClient";

/**
 * Placeholder public page. Replace the copy once the product is defined, and
 * add the footer, platform strip and ecosystem section once "webservices" is
 * registered as an EcosystemAppId in packages/ui (they require one).
 */

const brand = (
  <span className="flex flex-col leading-none">
    <span className="text-[9px] font-medium tracking-[0.24em] text-muted-foreground uppercase">
      sharpnr
    </span>
    <span className="text-base font-bold tracking-tight">Webservices</span>
  </span>
);

export function LandingPage() {
  const { data, isPending } = usePublicCurrentUser();
  const user = data?.data;

  const continueAction = (
    <Button asChild size="sm" className="px-4">
      <Link to="/dashboard">
        Continue to app
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </Button>
  );

  const primaryCta = user ? (
    <Button asChild size="lg" className="h-12 px-7">
      <Link to="/dashboard">
        Continue to app
        <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </Button>
  ) : (
    <Button asChild size="lg" className="h-12 px-7">
      <a href={`${config.authAppUrl}/signup`}>
        Create an account
        <ArrowRight className="ml-2 h-4 w-4" />
      </a>
    </Button>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <WebsiteHeader
        brand={brand}
        user={user}
        isPending={isPending}
        continueAction={continueAction}
      />

      <main>
        <WebsiteHero
          title="Webservices"
          lede="Part of the sharpnr platform."
          actions={primaryCta}
        />
      </main>
    </div>
  );
}

export default LandingPage;
