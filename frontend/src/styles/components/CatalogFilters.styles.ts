import { Input, Radio } from "antd";
import styled from "styled-components";
import { media } from "../theme";

export const FiltersWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin: 20px 0;

  ${media.mobile`
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  `}
`;

export const CategoryGroup = styled(Radio.Group)`
  flex-wrap: wrap;
  gap: 4px;

  .ant-radio-button-wrapper {
    margin: 2px 0;
  }

  ${media.mobile`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;

    .ant-radio-button-wrapper {
      flex: 1;
      text-align: center;
      min-width: 60px;
    }
  `}
`;

export const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  ${media.mobile`
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  `}
`;

export const StyledInput = styled(Input)`
  width: 220px;

  ${media.mobile`
    width: 100%;
  `}
`;
