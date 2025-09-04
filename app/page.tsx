import { Button } from "@/components/ui/button";
import db from "@/lib/db";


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
