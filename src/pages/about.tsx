import { title } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";
import PageContainer from "@/components/page-container";
import { Button } from "@heroui/button";

export default function DocsPage() {
  return (
    <DefaultLayout>
      <PageContainer>
        <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
          <div className="inline-block max-w-lg text-center justify-center">
            <h1 className={title()}>About</h1>
            <Button className="mt-4" color="primary" variant="shadow">
              Button
            </Button>
          </div>
        </section>
      </PageContainer>
    </DefaultLayout>
  );
}
