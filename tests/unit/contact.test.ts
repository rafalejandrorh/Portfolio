import { describe, expect, it } from "vitest";

import {
  buildContactEmailHref,
  buildIntroEmailHref,
  buildSharedContactLinks,
} from "../../src/lib/contact";

const filledEnv = {
  userLinkedin: "jane-doe",
  userGithub: "jane",
  userTelegram: "janedoe",
  phoneNumber: "584120000000",
  email: "jane@example.com",
  nameDeveloper: "Jane",
};

describe("contact link builders", () => {
  it("builds social, messaging and email links when env is present", () => {
    expect(buildSharedContactLinks(filledEnv)).toEqual({
      linkedin: "https://www.linkedin.com/in/jane-doe",
      github: "https://github.com/jane",
      whatsapp: "https://api.whatsapp.com/send?phone=584120000000&text=Hola,%20Jane!",
      telegram: "https://t.me/janedoe",
    });
    expect(buildIntroEmailHref(filledEnv)).toBe(
      "mailto:jane@example.com?subject=Contacto&body=Hola, Jane!"
    );
    expect(buildContactEmailHref(filledEnv)).toBe(
      "mailto:jane@example.com?subject=Proyecto%20de%20software&body=Hola,%20Jane!"
    );
  });

  it("omits every link when env values are missing", () => {
    expect(buildSharedContactLinks({})).toEqual({
      linkedin: undefined,
      github: undefined,
      whatsapp: undefined,
      telegram: undefined,
    });
    expect(buildIntroEmailHref({})).toBeUndefined();
    expect(buildContactEmailHref({})).toBeUndefined();
  });

  it("falls back to an empty name in the WhatsApp text", () => {
    expect(buildSharedContactLinks({ phoneNumber: "58412" }).whatsapp).toBe(
      "https://api.whatsapp.com/send?phone=58412&text=Hola,%20!"
    );
  });
});
