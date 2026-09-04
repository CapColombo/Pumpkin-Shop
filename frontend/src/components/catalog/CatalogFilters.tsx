import { SortOption } from "@/constants/catalog";
import { SearchOutlined } from "@ant-design/icons";
import { Radio } from "antd";
import { memo, useMemo } from "react";
import {
  CategoryGroup,
  FiltersWrapper,
  RightGroup,
  StyledInput,
} from "../../styles/components/CatalogFilters.styles";
import { Category } from "../../types";

interface CatalogFiltersProps {
  categories: Category[];
  selectedCategory: string;
  query: string;
  sort: SortOption;
  onCategoryChange: (value: string) => void;
  onQueryChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
}

const sortOptions = [
  { value: "popular", label: "Хиты" },
  { value: "novelty", label: "Новинки" },
  { value: "cheap", label: "Дёшевле" },
  { value: "expensive", label: "Дороже" },
];

export const CatalogFilters = memo(
  ({
    categories,
    selectedCategory,
    query,
    sort,
    onCategoryChange,
    onQueryChange,
    onSortChange,
  }: CatalogFiltersProps) => {
    const categoryOptions = useMemo(
      () => [
        { value: "all", label: "Все" },
        ...categories.map((c) => ({ value: String(c.id), label: c.name })),
      ],
      [categories],
    );

    return (
      <FiltersWrapper>
        <CategoryGroup
          key={selectedCategory}
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          optionType="button"
          buttonStyle="solid"
          size="middle"
        >
          {categoryOptions.map((opt) => (
            <Radio.Button key={opt.value} value={opt.value}>
              {opt.label}
            </Radio.Button>
          ))}
        </CategoryGroup>

        <RightGroup>
          <StyledInput
            placeholder="Поиск по каталогу"
            prefix={<SearchOutlined />}
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            allowClear
          />

          <Radio.Group
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            optionType="button"
            buttonStyle="solid"
            size="middle"
          >
            {sortOptions.map((opt) => (
              <Radio.Button key={opt.value} value={opt.value}>
                {opt.label}
              </Radio.Button>
            ))}
          </Radio.Group>
        </RightGroup>
      </FiltersWrapper>
    );
  },
);

CatalogFilters.displayName = "CatalogFilters";
