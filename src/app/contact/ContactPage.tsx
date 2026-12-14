import { HeadingSize } from "~/lib/types";
import { contactEmail, resumePath } from "~/lib/routes";
import Heading from "../_components/Heading";
import Wrapper from "../_components/Wrapper";
import AnchorLink from "../_components/AnchorLink";
import { Separator } from "../_components/ui/separator";

const elsewhereLinks = [
    { href: "/follow/linkedin", text: "LinkedIn" },
    { href: "/follow/github", text: "GitHub" },
    { href: "/follow/freecodecamp", text: "freeCodeCamp" },
    { href: "/follow/strava", text: "Strava" },
];

function ContactPage() {
    return (
        <section className="contact-page-section my-12">
            <Wrapper>
                <div className="grid gap-8">
                    <div className="grid gap-4">
                        <Heading text="Say hi" size={HeadingSize.H1} />
                        <Separator />
                        <p className="sm:max-w-md">
                            I like talking about product engineering, developer
                            experience, teaching and mentoring, and running and tennis.
                        </p>
                    </div>

                    <div className="grid gap-4">
                        <div className="grid gap-1 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
                            <Heading text="Email" size={HeadingSize.H2} />
                            <AnchorLink href={`mailto:${contactEmail}`} text={contactEmail} />
                        </div>

                        <div className="grid gap-1 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
                            <Heading text="Elsewhere" size={HeadingSize.H2} />
                            <ul className="flex flex-wrap gap-x-4 gap-y-1">
                                {elsewhereLinks.map(({ href, text }) => (
                                    <li key={href}>
                                        <AnchorLink
                                            href={href}
                                            text={text}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        />
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="grid gap-1 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
                            <Heading text="Résumé" size={HeadingSize.H2} />
                            <AnchorLink
                                href={resumePath}
                                text="Download PDF"
                                target="_blank"
                                rel="noopener noreferrer"
                            />
                        </div>
                    </div>
                </div>
            </Wrapper>
        </section>
    );
}

export default ContactPage;
