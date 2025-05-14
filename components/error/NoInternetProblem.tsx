import Error from "@/app/(utility)/Error";
//@ts-ignore
import noInternetPict from "@/assets/images/NoInternet.png";
import { NO_INTERNET } from "@/components/Errors";
import React from "react";

export default function NoInternet() {
  return (
    <Error
      picture={noInternetPict}
      problem="Pas d'internet"
      description={NO_INTERNET}
      information="Réessayez plus tard"
    />
  );
}
