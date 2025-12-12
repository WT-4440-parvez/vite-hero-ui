import { useState } from "react";
import { Button } from "@heroui/button";
import DefaultLayout from "@/layouts/default";
import PageContainer from "@/components/page-container";
import CustomButton from "@/components/ui/button";
import HeroTable from "@/components/ui/table";
import UiInput from "@/components/ui/input";
import UiTabs from "@/components/ui/tabs";
import { users } from "@/components/data/users";
import { EyeIcon, PlusIcon, SearchIcon } from "@/components/icons";

export default function UIDemoPage() {
  const [open, setOpen] = useState(false);

  const chips = ["Design", "Components", "React", "HeroUI"];

  const columns = [
    { name: "ID", uid: "id", sortable: true },
    { name: "Name", uid: "name", sortable: true },
    { name: "Email", uid: "email" },
    { name: "Status", uid: "status", sortable: true },
    { name: "Actions", uid: "actions" },
  ];

  const tabItems = [
    {
      key: "photos",
      title: "Photos",
      icon: <PlusIcon />,
      content: <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.</p>,
    },
    {
      key: "music",
      title: "Music",
      icon: <EyeIcon />,
      content: <p>Your music content... Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.</p>,
    },
    {
      key: "videos",
      title: "Videos",
      icon: <SearchIcon />,
      content: <p>Your videos content... Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.</p>,
    },
  ];

  return (
    <DefaultLayout>
      <PageContainer>
        <div className="space-y-8">
          <h1 className="text-3xl font-bold">UI Elements</h1>
          <section>
            <h2 className="text-xl font-semibold mb-3">Buttons</h2>
            <div className="flex gap-3 flex-wrap">
              {/* Direct used from Hero UI */}
              <Button color="primary" radius="sm">Primary</Button>
              <Button color="secondary">Secondary</Button>
              <Button color="success">Success</Button>
              <Button color="danger">Danger</Button>
              <Button color="warning">Warning</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="bordered">Bordered</Button>
            </div>
          </section>
          <section>
            <div className="flex gap-2 flex-wrap">
              {/* Custom Button Component */}
              <CustomButton size="sm">Custom Button</CustomButton>
              <CustomButton>Custom Button</CustomButton>
              <CustomButton size="lg">Custom Button</CustomButton>
              <CustomButton isLoading color="secondary">Loading</CustomButton>
              <CustomButton variant="bordered" color="warning">Loading</CustomButton>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Chips (primitive)</h2>
            <div className="flex gap-2 flex-wrap">
              {chips.map((c) => (
                <span key={c} className="inline-flex items-center px-3 py-1 rounded-full bg-sgx-light-blue text-sgx-white text-sm">
                  {c}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Cards (primitive)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border rounded-lg shadow-sm bg-white">
                <div className="p-4">
                  <h3 className="font-semibold">Card title</h3>
                  <p className="text-sm text-gray-600">This is a simple card example.</p>
                  <div className="mt-3">
                    <Button size="sm">Action</Button>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg shadow-sm bg-white">
                <div className="p-4">
                  <h3 className="font-semibold">Another card</h3>
                  <p className="text-sm text-gray-600">Cards are useful to group content.</p>
                </div>
              </div>
            </div>
          </section>
          <section>
            <h2 className="text-xl font-semibold mb-3">Input (UiInput)</h2>
            <div className="max-w-md">
              <UiInput placeholder="Search users..." />
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Tabs (UiTabs)</h2>
            <UiTabs
              tabs={tabItems}
              variant="bordered"
              color="primary"
              defaultSelectedKey="photos"
              onChange={(k) => console.log("Active tab:", k)}
            />
          </section>
          <h2 className="text-xl font-semibold mb-3">Table (Hero UI)</h2>
          <HeroTable
            columns={columns}
            items={users}
            showActions={true}
            onAdd={() => alert("Add new record")}
          />
          <section>
            <h2 className="text-xl font-semibold mb-3">Modal</h2>
            <div className="flex gap-3">
              <Button onClick={() => setOpen(true)} color="primary">Open modal</Button>
              <Button variant="bordered" color="success" onClick={() => setOpen(true)}>
                Open (bordered)
              </Button>
            </div>

            {open && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold">Demo Modal</h3>
                    <p className="mt-2">This modal is controlled via state from the demo page.</p>
                    <div className="mt-4 flex gap-2">
                      <Button onClick={() => setOpen(false)}>Close</Button>
                      <Button variant="ghost">Maybe</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </PageContainer>
    </DefaultLayout>
  );
}
