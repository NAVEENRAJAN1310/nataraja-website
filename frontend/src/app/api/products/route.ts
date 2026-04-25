import { NextResponse } from 'next/server';

export async function GET() {
  const mock_products = [
    {
      id: 1,
      name: "Mango Hard Boiled",
      texture: "Hard",
      weight_g: 4,
      moq_kg: 50,
      description: "Classic mango flavored hard boiled candy. Twist wrap."
    },
    {
      id: 2,
      name: "Orange Soft Chew",
      texture: "Chewy",
      weight_g: 5,
      moq_kg: 25,
      description: "Soft and chewy orange candy. Pillow pouch."
    }
  ];

  return NextResponse.json(mock_products);
}
