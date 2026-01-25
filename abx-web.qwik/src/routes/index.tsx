import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <>
      Happy coding.
    </>
  );
});

const description: string = "This is a website that is build for the learning purpose"
export const head: DocumentHead = {
  title: "ABX Suite",
  meta: [
    {
      name: description,
      content: description,
    },
  ],
};
