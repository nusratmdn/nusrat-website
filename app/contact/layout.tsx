import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Nusrat Mohiuddin to exchange ideas or discuss a project.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
