import { redirect } from "next/navigation";

export default function FullSiteRoute() {
  redirect("/?view=full");
}
