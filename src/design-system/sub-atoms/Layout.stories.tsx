import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../atoms/index.ts";
import { Grid, Inline, Stack, Text } from "./index.ts";

const meta = { title: "Sub-atoms/Layout" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const Box = ({ children }: { children: string }) => <Badge>{children}</Badge>;

export const StackAndInline: Story = {
  render: () => (
    <Stack gap={4}>
      <Inline gap={3} justify="between">
        <Text variant="heading">Inline, justify between</Text>
        <Box>Action</Box>
      </Inline>
      <Inline gap={2} wrap>
        <Box>Spotify</Box>
        <Box>Apple Music</Box>
        <Box>YouTube Music</Box>
      </Inline>
      <Stack gap={1} align="start">
        <Text variant="label">Stack, gap 1</Text>
        <Text variant="caption" tone="secondary">
          Children in a column
        </Text>
      </Stack>
    </Stack>
  ),
};

export const Grids: Story = {
  render: () => (
    <Stack gap={5}>
      <Grid layout="stats">
        <Box>One</Box>
        <Box>Two</Box>
        <Box>Three</Box>
      </Grid>
      <Grid layout="halves">
        <Box>Left half</Box>
        <Box>Right half</Box>
      </Grid>
      <Grid layout="options">
        <Box>Spotify</Box>
        <Box>Apple Music</Box>
        <Box>TikTok</Box>
        <Box>Deezer</Box>
      </Grid>
    </Stack>
  ),
};
