import Error from "@/app/(utility)/Error";
//@ts-ignore
import internalErrorPict from "@/assets/images/InternalError.png";
import { INTERNAL_ERROR } from "@/components/Errors";
import React from "react";

export default function InternalError() {
  return (
    <Error
      picture={internalErrorPict}
      problem="Problème interne"
      description={INTERNAL_ERROR}
      information="Contactez le support"
    />
  );
}
