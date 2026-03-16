import { AppSidebar } from "@/features/navigation/components/AppSidebar";
import { ThemeToggle } from "@/features/navigation/components/ThemeToggle";
import { Breadcrumbs } from "@/features/shared/components/BreadCrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "CRM System",
    template: "%s | CRM System",
  },
  description:
    "CRM system for managing users, skills, and professional CVs. Create, edit, and export CVs while organizing candidate data in one place.",
  keywords: [
    "CRM",
    "CV management",
    "resume management",
    "candidate management",
    "HR system",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col lg:flex-row h-screen w-screen">
      <AppSidebar />
      <div className="flex-1 px-6 py-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-4">
            <Breadcrumbs />
            <div className="shrink-0">
              <ThemeToggle />
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
