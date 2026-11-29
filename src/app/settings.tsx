import { Button } from "@/components/Button";
import { supabase } from "@/lib/supabase";

import { FeaturePlaceholder } from "@/components/FeaturePlaceholder";
import { useState } from "react";

export default function Settings() {
  const [email, setEmail] = useState("");

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setEmail(error.message);
    }
  }

  return (
    <>
      <FeaturePlaceholder
        title="Configs"
        description="Here you can adjust the application preferences."
        icon="settings-outline"
      />
      <Button label="Sign out" onPress={handleSignOut} />
    </>
  );
}
