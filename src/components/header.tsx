import UiInput from "@/components/ui/input";
import CustomButton from "@/components/ui/button";
import { EyeIcon } from "@/components/icons";

export default function Header({
  onToggle
}: {
  onToggle: () => void;
}) {
  return (
    <header className="bg-sgx-white sticky top-0 z-40 shadow-md">
      <div className="px-6 py-4 grid grid-cols-[auto_1fr_auto] items-center gap-4">

        {/* Toggle Button */}
        <CustomButton
          size="sm"
          className="bg-sgx-light-blue"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          <EyeIcon className="w-5 h-5" />
        </CustomButton>

        {/* Search Input */}
        <div className="w-full">
          <UiInput placeholder="Search indexes, components or settings..." />
        </div>

        {/* User Info */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="font-medium">John Doe</div>
          </div>

          <div className="w-10 h-10 bg-sgx-light-blue rounded-full flex items-center justify-center text-white">
            JD
          </div>
        </div>

      </div>
    </header>
  );
}
