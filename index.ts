import {Jimp} from 'jimp';
import { textToImage } from './tools/textToImage';
import { clear } from 'console';

clear();
const image = await textToImage("colourful natural coral reef realistic, no AI hallucination");
console.log(image);

const imageFile = await Jimp.read(image);

imageFile.resize({ w: 2560, h: 1600 }); // resize

await imageFile.write("test-small7.jpg"); // save
