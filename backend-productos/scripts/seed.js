require("dotenv").config();
const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

const categories = [
  {
    code: "FS",
    name: "Fundas Silicona Mate",
    products: [
      "Funda Silicona Mate Verde Bosque iPhone 15",
      "Funda Silicona Mate Crema Minimal iPhone 15",
      "Funda Silicona Mate Carbón iPhone 15 Pro",
      "Funda Silicona Mate Salvia iPhone 14",
      "Funda Silicona Mate Arena iPhone 14 Pro",
      "Funda Silicona Mate Oliva Oscuro iPhone 13",
      "Funda Silicona Mate Negro Mate Galaxy S24",
      "Funda Silicona Mate Verde Pino Galaxy S24 Ultra",
      "Funda Silicona Mate Hueso iPhone 16",
      "Funda Silicona Mate Grafito iPhone 16 Pro"
    ]
  },
  {
    code: "FM",
    name: "Fundas MagSafe",
    products: [
      "Funda MagSafe Vexa Verde Bosque iPhone 15 Pro",
      "Funda MagSafe Translúcida Humo iPhone 15",
      "Funda MagSafe Anillo Esmeralda iPhone 16",
      "Funda MagSafe Anillo Crema iPhone 16 Pro",
      "Funda MagSafe Piel Vegana Carbón iPhone 15 Pro Max",
      "Funda MagSafe Piel Vegana Oliva iPhone 14 Pro",
      "Funda MagSafe Mate Minimal Negro iPhone 14",
      "Funda MagSafe Acabado Soft-Touch Arena iPhone 13",
      "Funda MagSafe Edición Logo Relieve Verde iPhone 16 Pro Max",
      "Funda MagSafe Transparente Anti-Amarillo iPhone 15"
    ]
  },
  {
    code: "FA",
    name: "Fundas Antishock y Acrílico",
    products: [
      "Funda Antishock Borde Verde Bosque iPhone 15",
      "Funda Antishock Esquinas Reforzadas Carbón iPhone 16",
      "Funda Acrílico Rígido Logo Vexa Blanco iPhone 15 Pro",
      "Funda Acrílico Rígido Degradado Salvia iPhone 14",
      "Funda Bumper Deportivo Negro Mate Galaxy S24",
      "Funda Híbrida Trasera Mate Arena iPhone 13",
      "Funda Antishock Militar Verde Oliva iPhone 16 Pro",
      "Funda Acrílico Cristal Minimal iPhone 15 Pro Max",
      "Funda Protectora Cámara Deslizante Carbón Galaxy S23",
      "Funda Antishock Edición Streetwear Crema iPhone 14 Pro"
    ]
  },
  {
    code: "FP",
    name: "Fundas para AirPods",
    products: [
      "Funda AirPods Pro 2 Silicona Verde Bosque",
      "Funda AirPods Pro 2 Silicona Crema con Mosquetón",
      "Funda AirPods 3 Antishock Carbón Mate",
      "Funda AirPods 3 Piel Vegana Oliva",
      "Funda AirPods Pro 2 Logo Vexa Grabado Negro",
      "Funda AirPods 4 Silicona Salvia Minimal",
      "Funda AirPods 4 Acrílico Humo con Clip",
      "Funda AirPods Pro 2 Textura Acanalada Arena",
      "Funda AirPods 3 Deportiva Resistente al Agua",
      "Funda AirPods 4 Edición Duo Verde y Crema"
    ]
  },
  {
    code: "AC",
    name: "Accesorios Celular",
    products: [
      "Tarjetero MagSafe Vexa Verde Bosque",
      "Tarjetero MagSafe Piel Vegana Carbón",
      "Grip Magnético Minimal Crema",
      "Grip Magnético Logo Vexa Negro Mate",
      "Correa Crossbody para Celular Verde Oliva",
      "Correa de Muñeca Trenzada Arena",
      "Soporte Plegable MagSafe Aluminio Grafito",
      "Mica de Privacidad Cristal Templado iPhone 15/16",
      "Protector de Lentes Cámara Aro Verde Bosque",
      "Cable USB-C Trenzado Carga Rápida 1.5m Carbón"
    ]
  },
  {
    code: "GD",
    name: "Gorras Dad Hat Bordadas",
    products: [
      "Gorra Dad Hat Vexa Bordado Crema Verde Bosque",
      "Gorra Dad Hat Algodón Lavado Carbón",
      "Gorra Dad Hat Minimalista Arena Logo Verde",
      "Gorra Dad Hat Pana Fina Verde Oliva",
      "Gorra Dad Hat Vintage Washed Gris Jaspeado",
      "Gorra Dad Hat Bordado Lateral Negro Mate",
      "Gorra Dad Hat Edición Essential Hueso",
      "Gorra Dad Hat Visera Curva Verde Salvia",
      "Gorra Dad Hat Cierre Metálico Café Tierra",
      "Gorra Dad Hat Bicolor Crema y Verde Bosque"
    ]
  },
  {
    code: "GS",
    name: "Gorras Deportivas Dry-Fit",
    products: [
      "Gorra Running Dry-Fit Ultraligera Negra",
      "Gorra Training Transpirable Verde Bosque",
      "Gorra Deportiva Paneles Perforados Gris Grafito",
      "Gorra Dry-Fit Reflectante Logo Vexa Blanco",
      "Gorra Visera Suave Plegable Verde Oliva",
      "Gorra Gym Secado Rápido Hueso",
      "Gorra Athleisure Microfibra Carbón",
      "Gorra Deportiva Ajuste Velcro Salvia",
      "Gorra Trail Ligera Verde Pino",
      "Gorra Training Minimal Azul Petróleo"
    ]
  },
  {
    code: "GT",
    name: "Gorras Trucker",
    products: [
      "Gorra Trucker Malla Transpirable Verde Bosque y Crema",
      "Gorra Trucker Parche Bordado Vexa Negro",
      "Gorra Trucker Vintage Arena y Café",
      "Gorra Trucker Logo Relieve 3D Carbón",
      "Gorra Trucker Malla Oliva y Frente Hueso",
      "Gorra Trucker Streetwear Gris Oscuro",
      "Gorra Trucker Edición Limitada Verde Esmeralda",
      "Gorra Trucker Clásica Frente Espuma Negro",
      "Gorra Trucker Minimalista Monocromática Salvia",
      "Gorra Trucker Visera Plana Grafito"
    ]
  },
  {
    code: "BH",
    name: "Beanies y Bucket Hats",
    products: [
      "Beanie Tejido Acanalado Verde Bosque",
      "Beanie Fisherman Corto Carbón",
      "Beanie Algodón Suave Crema con Etiqueta Vexa",
      "Beanie Urbano Doblez Ancho Negro",
      "Beanie Punto Grueso Gris Jaspeado",
      "Bucket Hat Algodón Pesado Verde Oliva",
      "Bucket Hat Reversible Crema y Verde Bosque",
      "Bucket Hat Deportivo Nylon Impermeable Negro",
      "Bucket Hat Pana Minimalista Arena",
      "Bucket Hat Lavado Vintage Carbón"
    ]
  },
  {
    code: "HO",
    name: "Hoodies Oversize",
    products: [
      "Hoodie Oversize Heavyweight Verde Bosque",
      "Hoodie Oversize Algodón 420g Crema",
      "Hoodie Oversize Lavado Ácido Carbón",
      "Hoodie Oversize Bordado al Pecho Negro",
      "Hoodie Oversize Espalda Gráfica Vexa Oliva",
      "Hoodie Oversize Corte Boxy Gris Jaspeado",
      "Hoodie Oversize Sin Cordones Arena",
      "Hoodie Oversize Cierre Completo Verde Pino",
      "Hoodie Oversize Fleece Suave Hueso",
      "Hoodie Oversize Edición Studio Salvia"
    ]
  },
  {
    code: "SC",
    name: "Sudaderas Crewneck",
    products: [
      "Sudadera Crewneck Minimal Verde Bosque",
      "Sudadera Crewneck Cuello Alto Crema",
      "Sudadera Crewneck Algodón Pesado Carbón",
      "Sudadera Crewneck Media Cremallera Oliva",
      "Sudadera Crewneck Vintage Washed Gris",
      "Sudadera Crewneck Bordado Tonal Negro",
      "Sudadera Crewneck Corte Relajado Arena",
      "Sudadera Crewneck Felpa Ligera Salvia",
      "Sudadera Crewneck Contraste Cuello Hueso",
      "Sudadera Crewneck Essential Grafito"
    ]
  },
  {
    code: "PH",
    name: "Playeras Heavyweight",
    products: [
      "Playera Heavyweight 280g Boxy Verde Bosque",
      "Playera Heavyweight 280g Boxy Crema",
      "Playera Heavyweight 280g Boxy Carbón",
      "Playera Heavyweight Estampado Espalda Vexa Negro",
      "Playera Heavyweight Lavado Vintage Oliva",
      "Playera Heavyweight Cuello Grueso Arena",
      "Playera Heavyweight Manga Caída Gris Jaspeado",
      "Playera Heavyweight Bolsillo Frontal Verde Pino",
      "Playera Heavyweight Bordado Pecho Hueso",
      "Playera Heavyweight Edición Studio Salvia"
    ]
  },
  {
    code: "PB",
    name: "Playeras Básicas Minimal",
    products: [
      "Playera Básica Algodón Peinado Verde Bosque",
      "Playera Básica Algodón Peinado Blanco Hueso",
      "Playera Básica Algodón Peinado Negro Mate",
      "Playera Básica Corte Regular Gris Claro",
      "Playera Básica Manga Larga Carbón",
      "Playera Básica Manga Larga Crema",
      "Playera Básica Cuello Redondo Oliva",
      "Playera Básica Tejido Waffle Arena",
      "Playera Básica Pocket Minimal Salvia",
      "Pack 2 Playeras Básicas Vexa Negro y Crema"
    ]
  },
  {
    code: "PJ",
    name: "Pants y Joggers Casuales",
    products: [
      "Jogger Heavyweight Puño Elástico Verde Bosque",
      "Jogger Heavyweight Puño Elástico Carbón",
      "Pants Recto Wide-Leg Fleece Crema",
      "Pants Recto Wide-Leg Fleece Negro",
      "Jogger Cargo Urbano Verde Oliva",
      "Jogger Minimalista Gris Jaspeado",
      "Pants Relaxed Fit Algodón Arena",
      "Jogger Técnico Bolsillos con Cierre Grafito",
      "Pants Streetwear Cintura Ajustable Verde Pino",
      "Jogger Deportivo Casual Salvia"
    ]
  },
  {
    code: "CR",
    name: "Chamarras y Rompevientos",
    products: [
      "Rompevientos Ligero Impermeable Verde Bosque",
      "Rompevientos Half-Zip Minimal Carbón",
      "Chamarra Coach Streetwear Negra Logo Crema",
      "Chamarra Bomber Ligera Verde Oliva",
      "Sobrecamisa Pana Gruesa Arena",
      "Chaleco Acolchado Urbano Verde Pino",
      "Chaleco Técnico Multibolsillos Negro",
      "Chamarra Polar Fleece Crema y Verde",
      "Rompevientos Reflectante Running Gris Grafito",
      "Chamarra Workwear Algodón Lavado Carbón"
    ]
  },
  {
    code: "PD",
    name: "Playeras Deportivas Dry-Fit",
    products: [
      "Playera Deportiva Dry-Fit Compresión Negra",
      "Playera Deportiva Dry-Fit Regular Verde Bosque",
      "Playera Running Ultraligera Gris Grafito",
      "Playera Gym Sin Costuras Verde Oliva",
      "Playera Sin Mangas Tank Training Carbón",
      "Playera Sin Mangas Tank Minimal Hueso",
      "Playera Manga Larga Térmica Compresión Negra",
      "Playera Training Malla Trasera Salvia",
      "Playera Deportiva Corte Atlético Arena",
      "Playera Dry-Fit Logo Reflectante Verde Pino"
    ]
  },
  {
    code: "SD",
    name: "Shorts Deportivos",
    products: [
      "Short Deportivo 5 Pulgadas Dry-Fit Negro",
      "Short Deportivo 5 Pulgadas Verde Bosque",
      "Short Running 2 en 1 con Licra Interna Carbón",
      "Short Gym Bolsillos con Cierre Gris Grafito",
      "Short Training Tela Stretch Verde Oliva",
      "Short Basket Mesh Streetwear Crema",
      "Short Fleece Casual Corto Arena",
      "Short Compresión Interno Negro Mate",
      "Short Ligero Secado Rápido Salvia",
      "Short Athleisure Cintura Elástica Verde Pino"
    ]
  },
  {
    code: "LT",
    name: "Leggings y Tops Deportivos",
    products: [
      "Legging Cintura Alta Seamless Verde Bosque",
      "Legging Cintura Alta Seamless Negro Mate",
      "Legging Compresión con Bolsillo Lateral Carbón",
      "Biker Short Deportivo 6 Pulgadas Verde Oliva",
      "Biker Short Seamless Arena",
      "Top Deportivo Soporte Medio Verde Bosque",
      "Top Deportivo Espalda Cruzada Crema",
      "Top Deportivo Seamless Negro",
      "Crop Top Manga Larga Training Salvia",
      "Top Deportivo Escote Cuadrado Grafito"
    ]
  },
  {
    code: "CA",
    name: "Conjuntos Athleisure",
    products: [
      "Conjunto Hoodie y Jogger Vexa Verde Bosque",
      "Conjunto Hoodie y Jogger Vexa Crema",
      "Conjunto Crewneck y Short Fleece Carbón",
      "Conjunto Training Playera y Short Dry-Fit Negro",
      "Conjunto Seamless Top y Legging Verde Oliva",
      "Conjunto Seamless Top y Biker Short Salvia",
      "Conjunto Rompevientos y Pants Técnico Grafito",
      "Conjunto Boxy Tee y Pants Wide-Leg Arena",
      "Conjunto Running Ligero Verde Pino",
      "Conjunto Essential Relaxed Gris Jaspeado"
    ]
  },
  {
    code: "AG",
    name: "Accesorios Gym y Lifestyle",
    products: [
      "Calcetas Altas Deportivas Vexa Blanco y Verde (3 Pares)",
      "Calcetas Altas Deportivas Carbón y Crema (3 Pares)",
      "Tote Bag Lona Pesada Logo Vexa Crema",
      "Tote Bag Lona Pesada Verde Bosque",
      "Mochila Deportiva Impermeable Carbón 25L",
      "Maleta Gym Duffel Minimalista Verde Oliva",
      "Cilindro Térmico Acero Inoxidable 750ml Verde Bosque",
      "Shaker Deportivo Mate 600ml Negro",
      "Toalla Microfibra Gym Secado Rápido Grafito",
      "Muñequeras Deportivas Compresión Par Negro"
    ]
  }
];

const suppliers = [
  "Vexa Studio Textiles MX",
  "TechCase Labs Monterrey",
  "Headwear & Bordados del Centro",
  "Athleisure Pro Fabrics",
  "Streetwear Heavyweight Co.",
  "Minimalist Accessories Supply",
  "ActiveDry Performance Wear",
  "EcoPack & Lifestyle Imports"
];

function productSku(categoryCode, itemIndex) {
  return `VEX-${categoryCode}-${String(itemIndex + 1).padStart(3, "0")}`;
}

async function seed() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL es obligatorio para cargar el seed.");
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.PGSSLMODE === "require" ? { rejectUnauthorized: false } : undefined
  });
  const client = await pool.connect();
  try {
    const schema = fs.readFileSync(path.join(__dirname, "../../database/schema.sql"), "utf8");
    await client.query(schema);
    await client.query("BEGIN");
    await client.query("TRUNCATE TABLE productos, categorias, proveedores RESTART IDENTITY CASCADE");

    const categoryIds = new Map();
    for (const category of categories) {
      const result = await client.query(
        `INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2)
         ON CONFLICT (nombre) DO UPDATE SET descripcion = EXCLUDED.descripcion RETURNING id`,
        [category.name, `Colección Vexa de ${category.name.toLowerCase()}.`]
      );
      categoryIds.set(category.code, result.rows[0].id);
    }

    const supplierIds = [];
    for (const supplier of suppliers) {
      const result = await client.query(
        `INSERT INTO proveedores (nombre) VALUES ($1)
         ON CONFLICT (nombre) DO UPDATE SET nombre = EXCLUDED.nombre RETURNING id`,
        [supplier]
      );
      supplierIds.push(result.rows[0].id);
    }

    let index = 0;
    for (const category of categories) {
      for (let itemIndex = 0; itemIndex < category.products.length; itemIndex += 1) {
        index += 1;
        const name = category.products[itemIndex].replace(/\s{2,}/g, " ");
        const sku = productSku(category.code, itemIndex);
        const price = (149 + ((index * 67.5) % 1150)).toFixed(2);
        const stock = ((index * 29) % 150) + 1;
        await client.query(
          `INSERT INTO productos (nombre, sku, precio, stock, categoria_id, proveedor_id)
           VALUES ($1, $2, $3, $4, $5, $6)
           ON CONFLICT (sku) DO UPDATE SET nombre = EXCLUDED.nombre, precio = EXCLUDED.precio,
               categoria_id = EXCLUDED.categoria_id,
               proveedor_id = EXCLUDED.proveedor_id, updated_at = now()`,
          [name, sku, price, stock, categoryIds.get(category.code), supplierIds[index % supplierIds.length]]
        );
      }
    }

    if (index !== 200) throw new Error(`El catálogo debe tener exactamente 200 productos; encontrados: ${index}.`);
    await client.query("COMMIT");
    console.log(`Seed completado: ${index} productos, ${categories.length} categorías y ${suppliers.length} proveedores.`);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

if (require.main === module) {
  seed().catch((error) => {
    console.error("No se pudo cargar el catálogo:", error.message);
    process.exitCode = 1;
  });
}

module.exports = { categories, suppliers, productSku };
