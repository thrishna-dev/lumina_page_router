import type { GetServerSideProps } from "next";

type DynamicSearchProps = {
  myParams: string[];
};

export const getServerSideProps: GetServerSideProps<DynamicSearchProps> = async (
  context
) => {
  const myParams = (context.params?.myParams as string[] | undefined) ?? [];

  return {
    props: { myParams },
  };
};

export default function DynamicSearch({ myParams }: DynamicSearchProps) {
  const category = myParams[0];
  const group = myParams[1];
  const brand = myParams[2];
  const modelNo = myParams[3];

  return (
    <div>
      DynamicSearch: {category}-{group}-{brand}-{modelNo}
    </div>
  );
}
