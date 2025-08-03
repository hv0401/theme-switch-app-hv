import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useTheme } from "../contexts/ThemeContext";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

const CardGrid = styled.div<{layout: string}>`
  display: grid;
  grid-template-columns: ${({layout}) => (layout==="grid" ? "repeat(auto-fit, minmax(230px, 1fr))" : "1fr")};
  gap: 1.3rem;
  margin-top: 1.5rem;
  width: 100%;
`;

const Card = styled.div<{theme: any}>`
  background: ${({theme}) => theme.cardBackground};
  box-shadow: 0 2px 10px rgba(44,44,44,0.08);
  border-radius: ${({theme}) => theme.borderRadius};
  padding: 1.2rem;
  transition: box-shadow 0.2s, background 0.3s;
  font-family: inherit;
  display: flex;
  flex-direction: column;
  align-items: ${({theme}) => theme.layout === "cards" ? "center" : "flex-start"};
`;

const CardImage = styled.img`
  max-width: 80px;
  max-height: 80px;
  margin-bottom: 0.7rem;
`;

const CardList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const { themeStyles } = useTheme();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(x => x.json())
      .then(setProducts);
  }, []);

  const layout = themeStyles.layout === "cards" ? "grid" : "list";
  return (
    <CardGrid layout={layout}>
      {products.slice(0, 6).map(p => (
        <Card key={p.id} theme={themeStyles}>
          <CardImage src={p.image} alt={p.title} />
          <h4 style={{
            fontSize: "1.04rem",
            fontWeight: 600,
            margin: "0.6rem 0 0.3rem 0",
            color: themeStyles.secondary
          }}>{p.title.slice(0, 26)}{p.title.length>26?'...':''}</h4>
          <div style={{fontWeight:700, color:themeStyles.accent}}>${p.price}</div>
        </Card>
      ))}
    </CardGrid>
  );
};

export default CardList;
