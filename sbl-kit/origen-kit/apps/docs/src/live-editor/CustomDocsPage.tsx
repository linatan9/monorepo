import {
  Title,
  Subtitle,
  Description,
  Primary,
  Controls,
  Stories,
  useOf,
} from "@storybook/addon-docs/blocks";

export function CustomDocsPage() {
  const resolvedMeta = useOf("meta", ["meta"]);
  const storyCount = Object.keys(resolvedMeta.csfFile.stories).length;
  const isSingle = storyCount === 1;

  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      {isSingle && <Description of="story" />}
      <Primary />
      <Controls />
      {!isSingle && <Stories />}
    </>
  );
}
