import { Button } from "antd";
import { memo } from "react";
import { PRODUCT_MESSAGES } from "../../constants/product";
import { NotFoundWrapper } from "../../styles/pages/Product.styles";

export const ProductNotFound = memo(() => {
  return (
    <NotFoundWrapper>
      <h2>{PRODUCT_MESSAGES.NOT_FOUND_TITLE}</h2>
      <p>{PRODUCT_MESSAGES.NOT_FOUND_DESCRIPTION}</p>
      <Button type="primary" href="/catalog">
        {PRODUCT_MESSAGES.BACK_TO_CATALOG}
      </Button>
    </NotFoundWrapper>
  );
});

ProductNotFound.displayName = "ProductNotFound";
