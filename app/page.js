import { redirect } from "next/navigation";

// Home page — redirect to shop
// No auth required, anyone can browse
export default function HomePage() {
  redirect("/shop");
}