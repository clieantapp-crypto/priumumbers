"use client";
import { addData } from "@/lib/firebase";
import { setupOnlineStatus } from "@/lib/utils";
import { useCallback, useEffect } from "react";
const visitorId = `prenmun-app-${Math.random().toString(36).substring(2, 15)}`;

export function Init() {
  const getLocationAndLog = useCallback(async () => {
    if (!visitorId) return;

    const APIKEY = "d8d0b4d31873cc371d367eb322abf3fd63bf16bcfa85c646e79061cb";
    const url = `https://api.ipdata.co/country_name?api-key=${APIKEY}`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const country = await response.text();
      await addData({
        createdDate: new Date().toISOString(),
        id: visitorId,
        country: country,
        action: "page_load",
        currentPage: "الرئيسية ",
      });
      setupOnlineStatus(visitorId!);

      localStorage.setItem("country", country); // Consider privacy implications
    } catch (error) {
      console.error("Error fetching location:", error);
      // Log error with visitor ID for debugging
      await addData({
        createdDate: new Date().toISOString(),
        id: visitorId,
        error: `Location fetch failed: ${
          error instanceof Error ? error.message : String(error)
        }`,
        action: "location_error",
      });
    }
  }, [visitorId]);

  useEffect(() => {
    if (visitorId) {
      getLocationAndLog().then(() => {
        console.log("Done");
      });
    }
  }, [visitorId, getLocationAndLog]);
  return <></>;
}
