import { Link, useLocation } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { Tooltip } from "@heroui/react";

export default function Sidebar({ collapsed = false }: { collapsed?: boolean }) {
    const location = useLocation();

    return (
        <aside
            className={`
            bg-sgx-blue border-r min-h-screen sticky top-0
            transition-[width] duration-300 ease-in-out
            ${collapsed ? "w-18" : "w-64"}
        `}
        >
            <div className="p-4 flex flex-col h-full">
                {/* Logo */}
                <div className="flex items-center gap-3 mb-6">
                    <Link
                        to="/"
                        className="w-10 h-10 rounded-lg bg-sgx-light-blue flex items-center justify-center text-sgx-white font-bold"
                    >
                        I
                    </Link>

                    {!collapsed && (
                        <span className="text-sgx-white font-semibold">Index Management</span>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1">
                    <ul className="space-y-2">
                        {siteConfig.navItems.map((item) => {
                            const isActive = location.pathname === item.href;
                            const Icon = item.icon;
                            return (
                                <li key={item.href}>
                                    <Tooltip
                                        content={collapsed ? item.label : ""}
                                        placement="right"
                                        offset={12}
                                        isDisabled={!collapsed}
                                        className="bg-sgx-blue text-sgx-green px-2 py-1 rounded shadow"
                                    >
                                        <Link
                                            to={item.href}
                                            className={`flex items-center gap-3 p-3 rounded-lg transition-all
                                    ${collapsed ? "justify-center" : ""}
                                    ${isActive
                                                    ? "bg-sgx-light-blue/10 text-sgx-green font-semibold"
                                                    : "text-sgx-white hover:bg-sgx-light-blue/10"
                                                }`}
                                        >
                                            <Icon className="w-5 h-5" />
                                            {!collapsed && <span>{item.label}</span>}
                                        </Link>
                                    </Tooltip>
                                </li>

                            );
                        })}
                    </ul>
                </nav>

                {!collapsed && (
                    <div className="mt-6 text-sm text-default-400">
                        Index Automation Studio v2.0
                    </div>
                )}
            </div>
        </aside>
    );
}
