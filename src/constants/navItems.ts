import { LayoutDashboard, Library, PlusCircle, FileCode2, Wallet, ShieldCheck } from 'lucide-react';

export const navItems = [
    {
        id: 1,
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard
    },
    {
        id: 2,
        label: "AI Libraries",
        href: "/oracle",
        icon: Library
    },
    {
        id: 3,
        label: "Contribute",
        href: "/create-oracle",
        icon: PlusCircle
    },
    {
        id: 4,
        label: "My Contracts",
        href: "/agent",
        icon: FileCode2
    },
    {
        id: 5,
        label: "Subscriptions",
        href: "/subscriptions",
        icon: Wallet
    },
    {
        id: 6,
        label: "Admin",
        href: "/admin",
        icon: ShieldCheck,
        adminOnly: true // This will be used to conditionally show the item
    }
];