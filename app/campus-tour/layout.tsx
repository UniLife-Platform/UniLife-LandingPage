import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Campus Activation Tour",
  description:
    "Study · Connect · Thrive · Direct-to-student campus engagement across Lagos State. See the UniLife Campus Activation Tour itinerary, how campus visits work, and how to get involved.",
  path: "/campus-tour",
});

export default function CampusTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
