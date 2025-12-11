import { Link } from "@heroui/link";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { button as buttonStyles } from "@heroui/theme";

import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";
import DefaultLayout from "@/layouts/default";
import { Button } from "@heroui/button";

export default function IndexPage() {
  return (
    <DefaultLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-lg text-center justify-center">
          <span className={title()}>Make&nbsp;</span>
          <span className={title({ color: "violet" })}>beautiful&nbsp;</span>
          <br />
          <span className={title()}>
            websites regardless of your design experience.
          </span>
          <div className={subtitle({ class: "mt-4" })}>
            Beautiful, fast and modern React UI library.
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            isExternal
            className={buttonStyles({
              color: "primary",
              radius: "full",
              variant: "shadow",
            })}
            href={siteConfig.links.docs}
          >
            Documentation
          </Link>
          <Link
            isExternal
            className={buttonStyles({ variant: "bordered", radius: "full" })}
            href={siteConfig.links.github}
          >
            <GithubIcon size={20} />
            GitHub
          </Link>
          <Button as="a" href="/pricing" radius="full" color="primary" variant="shadow">
            Primary
          </Button>
          <Button as="a" href="/pricing" radius="full" color="secondary" variant="shadow">
            Secondary
          </Button>
          <Button as="a" href="/pricing" radius="full" color="success" variant="shadow">
            Success
          </Button>
          <Button as="a" href="/pricing" radius="full" color="warning" variant="shadow">
            Warning
          </Button>
          <Button as="a" href="/pricing" radius="full" color="danger" variant="shadow">
            Danger
          </Button>
        </div>
        <div className="flex gap-3 mt-4">
          <div className="bg-sgx-blue px-4 py-2 rounded-xl font-medium text-sgx-white">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi, voluptatum atque? Quos, consectetur quas. Veritatis voluptate, adipisci debitis error recusandae a eaque, ullam, maiores nemo at itaque quidem aliquam laudantium.
          </div>
          <div className="bg-sgx-green px-4 py-2 rounded-xl font-medium text-sgx-white">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi, voluptatum atque? Quos, consectetur quas. Veritatis voluptate, adipisci debitis error recusandae a eaque, ullam, maiores nemo at itaque quidem aliquam laudantium.
          </div>
        </div>

        <div className="mt-8"> 
          <Snippet hideCopyButton hideSymbol variant="bordered">
            <span>
              Get started by editing{" "}
              <Code color="warning">pages/index.tsx</Code>
            </span>
          </Snippet>
        </div>
      </section>
    </DefaultLayout>
  );
}
