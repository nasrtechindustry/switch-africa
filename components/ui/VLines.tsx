type VLinesProps = {
  colored?: boolean;
};

export function VLines({ colored = false }: VLinesProps) {
  return (
    <div className={colored ? "v-lines v-lines--mods-color" : "v-lines"}>
      <div className="v-lines__inner" />
    </div>
  );
}
