import { Button } from "@/components/ui/button";
import db from "@/lib/db";
import Image from "next/image";

export default async function Home() {
  const user = db.user.findFirst();
  console.log(user);
  return (
    <div>
      <Button variant="outline">
        Click me
      </Button>
    </div>
  );
}
