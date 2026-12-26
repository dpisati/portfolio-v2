import { Column, Heading, Meta, Text } from "@once-ui-system/core";
import { baseURL, person } from "@/resources";
import { TaskBoard } from "./TaskBoard";
import s from "./system.module.scss";

export const metadata = Meta.generate({
  title: `Design system | ${person.name}`,
  description: "Explore Daniel Pisati’s interactive React components, typography and colour tokens. Try sorting, filtering, form validation and recovery states.",
  image: "/api/og/generate?title=Design%20system",
  baseURL,
  path: "/design-system",
});

export default function DesignSystem() {
  return (
    <Column maxWidth="m" fillWidth paddingTop="24" gap="48" className={s.system}>
      <header>
        <span className={s.kicker}>Design × React</span>
        <Heading as="h1" variant="display-strong-m">Design system</Heading>
        <p>I like to test a component where people actually use it. Here’s a small task list built from the same React components as the preview on my homepage.</p>
      </header>
      <section className={s.split}>
        <div>
          <span className={s.kicker}>01 / Components</span>
          <Heading as="h2" variant="heading-strong-xl">Try the interaction</Heading>
          <p>Sort by task, filter by status or add a task. Try a duplicate name to see how the form helps you recover.</p>
          <p>The four buttons simulate data states. Try Error, then Retry. Your tasks stay in this tab until you refresh.</p>
          <p>Use Tab to move between controls, arrow keys in the dropdown and Enter to submit.</p>
        </div>
        <TaskBoard />
      </section>
      <section className={s.split}>
        <div>
          <span className={s.kicker}>02 / Colour</span>
          <Heading as="h2" variant="heading-strong-xl">Colour with a purpose</Heading>
          <p>Switch themes in the navigation to see the palette change. Status labels keep the meaning clear even when the colours look similar.</p>
        </div>
        <div className={s.samples}>
          {["page-background","neutral-on-background-strong","brand-on-background-medium","danger-on-background-strong"].map(token => (
            <div key={token}><i style={{ background: `var(--${token})` }} /><code>--{token}</code></div>
          ))}
        </div>
      </section>
      <section className={s.split}>
        <div>
          <span className={s.kicker}>03 / Typography</span>
          <Heading as="h2" variant="heading-strong-xl">A readable hierarchy</Heading>
          <p>I use Geist across the portfolio. Type styles map directly to React variants so a heading keeps its place in the hierarchy on smaller screens.</p>
        </div>
        <div className={s.samples}>
          <div><Text variant="heading-strong-xl">Design tasks</Text><code>heading-strong-xl</code></div>
          <div><Text variant="body-default-m">Check keyboard navigation</Text><code>body-default-m</code></div>
          <div><Text variant="label-strong-s">Review</Text><code>label-strong-s</code></div>
        </div>
      </section>
      <section>
        <span className={s.kicker}>04 / Implementation</span>
        <Heading as="h2" variant="heading-strong-xl">From a sketch to React</Heading>
        <p>I start with the decisions behind a screen. What should stay visible when a request fails? Here the form stays in place, keeps your draft and disables submission until the list is ready again.</p>
        <p>The same button handles sorting, retrying and submitting. A native select gives mobile users a familiar picker. React derives the visible rows from one list, so changing the sort order or filter never changes the underlying tasks.</p>
      </section>
    </Column>
  );
}
