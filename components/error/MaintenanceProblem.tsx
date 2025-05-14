import Error from "@/app/(utility)/Error";
//@ts-ignore
import maintenancePict from "@/assets/images/Maintenance.png";
import { MAINTENANCE } from "@/components/Errors";
import React from "react";

export default function Maintenance() {
  return (
    <Error
      picture={maintenancePict}
      problem="Maintenance"
      description={MAINTENANCE}
      information="Revenez plus tard"
    />
  );
}
