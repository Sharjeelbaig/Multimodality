import { openai } from "../config/openai";

export async function textToImage(prompt: string): Promise<string> {
   const image = await openai.images.generate({
  prompt: prompt,
  model: '@cf/stabilityai/stable-diffusion-xl-base-1.0',
  size: "1024x1024",
  quality: "hd",
  n: 1,
});
    return (image?.data?.[0])?.url as any;
}

