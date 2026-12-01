import { Projectdatas } from "../../constants/Projectdatas"
import Projectchild from "./Projectchild"

function Projectparent() {
  return (
    <div className="grid sm:grid-cols-3 gap-16 grid-cols-1 pt-20 px-10"> 
        {
            Projectdatas.map((proj)=>(
                <Projectchild
                key={proj.id}
                image={proj.image}
                title={proj.title}
                description={proj.description}
                url={proj.url}
                button={proj.button}
                
                />

            ))
        }
    </div>
  )
}

export default Projectparent