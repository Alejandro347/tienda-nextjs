import Form from "next/form";

export default function LayoutCatalogo({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="entrada">
        <h1>Café, hamacas y artesanías de El Salvador</h1>
        <Form action="/" role="search">
          <label htmlFor="buscar">Buscar un producto</label>
          <div className="junto">
            <input id="buscar" name="buscar" type="search" maxLength={100} />
            <button>Buscar</button>
          </div>
        </Form>
      </div>
      {children}
    </>
  );
}
