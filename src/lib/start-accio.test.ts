import { expect, it } from "vitest";
import { ACCIO_REFERRAL_URL } from "./start-accio";

it("preserves the owner's registration referral and return destination", () => {
  expect(ACCIO_REFERRAL_URL).toBe("https://www.accio.com/login?sId=KECtp1GttZ42%2FwpJUH5IxQ%3D%3D&ic=IC506004212009&tenant=accio&src=p_referral_IC506004212009&source=invite_center&return_url=https%3A%2F%2Fwww.accio.com%2Fwork%2F");
});