
interface UsuarioProps{
  params: Promise<{id:string}>;
}

const Usuario = async ({ params } : UsuarioProps) => {
  const { id } = await params; 
  return(
    <>
      <h1>Usuario com ID : { id }</h1>
    </>
  )
}

export default Usuario;
