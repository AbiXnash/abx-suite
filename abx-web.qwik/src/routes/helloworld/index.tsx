import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

export default component$(() => {
  return (
    <>
      Hello world! You a easter Egg!!
    </>
  );
});

const description: string = "ABX Suite Easter Egg"
export const head: DocumentHead = {
  title: "Hello World",
  meta: [
    {
      name: description,
      content: description,
    },
  ],
};
