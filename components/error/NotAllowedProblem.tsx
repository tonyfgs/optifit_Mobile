import Error from "@/app/(utility)/Error";
//@ts-ignore
import notAllowedPict from "@/assets/images/NotAllowed.png";
import { NOT_AUTHORIZED } from "@/components/Errors";
import React from "react";

export default function NotAllowedProblem() {
  return (
    <Error
      picture={notAllowedPict}
      problem="Pas autorisé"
      description={NOT_AUTHORIZED}
      information="Connectez vous avec plus de privilèges"
    />
  );
}
