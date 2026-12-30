'use client'

import React from "react";
import { useSearchParams } from "next/navigation";
import SignupForm from "./signup-form";
import { parseServices } from "../../../../lib/signup-fields";

/**
 * ?service= no longer picks a form -- there is only one -- it pre-ticks the
 * matching box, so every link that used to point at a variant still lands the
 * visitor on the right starting point.
 */
export default function SignupFormFromLink() {
    return <SignupForm initialServices={parseServices(useSearchParams().get('service'))}/>;
}
