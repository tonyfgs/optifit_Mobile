import Error from "@/components/Error";
//@ts-ignore
import blockedPict from "@/assets/images/Blocked.png";
import { FEATURE_LOCKED } from "@/components/Errors";
import React from "react";

export default function Blocked() {
  return (
    <Error
      picture={blockedPict}
      problem="Fonctionnalité bloquée"
      description={FEATURE_LOCKED}
      information="Devenez PREMIUM pour débloquer"
    />
  );
}
