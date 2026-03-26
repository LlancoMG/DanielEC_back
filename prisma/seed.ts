import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Limpiar datos existentes
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  console.log('🗑️  Base de datos limpiada');

  // Crear productos
  const products = [
    {
      name: "Whey Protein Gold Standard 2lb",
      description: "Proteina de suero de leche de alta calidad con 24g de proteina por servicio. Ideal para la recuperacion muscular post-entrenamiento. 24g de proteina por servicio, 5.5g de BCAAs, Bajo en grasa y azucar, Sabor: Doble Chocolate, 74 servicios por envase",
      price: 45990,
      category: "Proteinas",
      image: "/images/products/whey-gold.jpg"
    },
    {
      name: "Creatina Monohidratada 300g",
      description: "Creatina monohidratada pura para aumentar la fuerza y el rendimiento deportivo. Sin sabor, facil de mezclar. 5g de creatina por servicio, Sin sabor, 60 servicios, Aumenta la fuerza, Mejora el rendimiento",
      price: 18990,
      category: "Creatina",
      image: "/images/products/creatina-mt.jpg"
    },
    {
      name: "BCAA 8:1:1 Amino Blast 400g",
      description: "Aminoacidos de cadena ramificada con ratio 8:1:1 para maxima recuperacion muscular y reduccion del catabolismo. Ratio 8:1:1 (Leucina-Isoleucina-Valina), Sabor: Fruit Punch, 40 servicios, Sin azucar, Recuperacion muscular",
      price: 22490,
      category: "Aminoacidos",
      image: "/images/products/bcaa-star.jpg"
    },
    {
      name: "Multivitaminico Daily Formula 100 tabs",
      description: "Complejo multivitaminico completo con minerales esenciales para deportistas. Cubre las necesidades diarias de vitaminas. 25 vitaminas y minerales, 1 tableta por dia, 100 servicios, Con vitamina D3, Incluye zinc y magnesio",
      price: 12990,
      category: "Vitaminas",
      image: "/images/products/multi-universal.jpg"
    },
    {
      name: "C4 Original Pre-Workout 390g",
      description: "Pre-entreno potente con cafeina, beta-alanina y creatina nitrato para energia explosiva y enfoque mental durante el entrenamiento. 150mg de cafeina, Beta-alanina 1.6g, 30 servicios, Sabor: Blue Raspberry, Energia y enfoque",
      price: 32990,
      category: "Pre-entreno",
      image: "/images/products/c4-original.jpg"
    },
    {
      name: "Hydroxycut Hardcore Elite 110 caps",
      description: "Quemador de grasa termogenico de alta potencia con ingredientes clinicamente probados para la perdida de peso. 270mg de cafeina, 110 capsulas, Extracto de cafe verde, Termogenico potente, 55 servicios",
      price: 28990,
      category: "Quemadores",
      image: "/images/products/hydroxycut.jpg"
    },
    {
      name: "Isolate Whey Protein 5lb",
      description: "Proteina aislada de suero de leche hidrolizada. 25g de proteina con 0g de grasa por servicio. Absorcion ultra rapida. 25g de proteina aislada, 0g de grasa, 0g de azucar, Sabor: Gourmet Chocolate, 71 servicios",
      price: 72990,
      category: "Proteinas",
      image: "/images/products/iso100-dyma.jpg"
    },
    {
      name: "Creatina HCL 120 caps",
      description: "Creatina HCL en capsulas para mayor absorcion y sin retencion de liquidos. Ideal para deportistas que buscan definicion. 750mg por capsula, 120 capsulas, Sin retencion de liquidos, Mayor absorcion, 40 servicios",
      price: 14990,
      category: "Creatina",
      image: "/images/products/creatina-hcl.jpg"
    },
    {
      name: "Glutamina Powder 300g",
      description: "L-Glutamina pura en polvo para recuperacion muscular y apoyo del sistema inmunologico. Sin sabor. 5g por servicio, Sin sabor, 60 servicios, Recuperacion muscular, Sistema inmunologico",
      price: 19990,
      category: "Aminoacidos",
      image: "/images/products/glutamina-on.jpg"
    },
    {
      name: "Vitamina D3 5000 IU 120 caps",
      description: "Vitamina D3 de alta potencia para huesos fuertes, sistema inmunologico y salud general. 5000 IU por capsula. 5000 IU por capsula, 120 capsulas, Salud osea, Sistema inmune, 4 meses de uso",
      price: 8990,
      category: "Vitaminas",
      image: "/images/products/vitd3-now.jpg"
    },
    {
      name: "Assault Pre-Workout 345g",
      description: "Pre-entreno completo con 5 sistemas de energia para entrenamiento intenso. Con creatina, beta-alanina y cafeina. 200mg de cafeina, 3g de creatina, 30 servicios, Sabor: Watermelon, 5 sistemas de energia",
      price: 27990,
      category: "Pre-entreno",
      image: "/images/products/assault-mp.jpg"
    },
    {
      name: "L-Carnitina Liquida 473ml",
      description: "L-Carnitina liquida de rapida absorcion para utilizar la grasa como fuente de energia durante el ejercicio. 3000mg por servicio, 31 servicios, Sabor: Berry Blast, Rapida absorcion, Sin azucar",
      price: 16990,
      category: "Quemadores",
      image: "/images/products/carnitina-nutrex.jpg"
    },
    {
      name: "Mass Tech Extreme 2000 6lb",
      description: "Ganador de masa muscular con 80g de proteina y 400 calorias por servicio. Ideal para hardgainers que buscan aumentar peso. 80g de proteina, 400 calorias, Sabor: Triple Chocolate, 8 servicios, Con creatina y BCAAs",
      price: 54990,
      category: "Proteinas",
      image: "/images/products/masstech.jpg"
    },
    {
      name: "Beta Alanina 500g",
      description: "Beta-Alanina pura para mejorar la resistencia muscular y retrasar la fatiga durante entrenamientos intensos. 3.2g por servicio, 156 servicios, Sin sabor, Retrasa la fatiga, Mejora la resistencia",
      price: 15990,
      category: "Aminoacidos",
      image: "/images/products/beta-alanina.jpg"
    },
    {
      name: "Omega 3 Fish Oil 200 caps",
      description: "Aceite de pescado de alta calidad con EPA y DHA para salud cardiovascular, articulaciones y funcion cerebral. 1000mg por capsula, 180mg EPA / 120mg DHA, 200 capsulas, Salud cardiovascular, Funcion cerebral",
      price: 14990,
      category: "Vitaminas",
      image: "/images/products/omega3-now.jpg"
    },
    {
      name: "N.O. Xplode Pre-Workout 555g",
      description: "Pre-entreno legendario con oxido nitrico para bombeo muscular extremo, energia y concentracion durante el entrenamiento. 275mg de cafeina, 3.2g beta-alanina, 30 servicios, Sabor: Fruit Punch, Bombeo muscular",
      price: 35990,
      category: "Pre-entreno",
      image: "/images/products/noxplode.jpg"
    },
    {
      name: "Animal Cuts 42 packs",
      description: "Complejo quemador de grasa completo con 8 complejos sinergicos para corte y definicion muscular extrema. 42 paquetes, 8 complejos activos, Termogenico, Diuretico, Metabolizador de grasa",
      price: 42990,
      category: "Quemadores",
      image: "/images/products/animal-cuts.jpg"
    },
    {
      name: "Casein Protein Gold Standard 2lb",
      description: "Proteina de caseina de liberacion lenta para alimentar tus musculos durante la noche. 24g de proteina por servicio. 24g de proteina, Liberacion lenta, Sabor: Chocolate Supreme, 28 servicios, Ideal antes de dormir",
      price: 48990,
      category: "Proteinas",
      image: "/images/products/casein-gold.jpg"
    },
    {
      name: "ZMA 90 caps",
      description: "Suplemento de zinc, magnesio y vitamina B6 para mejorar la recuperacion, el sueno y los niveles de testosterona natural. Zinc 30mg, Magnesio 450mg, Vitamina B6 10.5mg, 90 capsulas, Mejora el sueno",
      price: 16990,
      category: "Vitaminas",
      image: "/images/products/zma-on.jpg"
    },
    {
      name: "Creatina Creapure 500g",
      description: "Creatina monohidratada certificada Creapure de la mas alta pureza. Sin impurezas, maxima efectividad. 5g por servicio, 100 servicios, Certificada Creapure, 99.99% pura, Sin sabor",
      price: 24990,
      category: "Creatina",
      image: "/images/products/creapure.jpg"
    },
    {
      name: "EAA Essential Amino Acids 390g",
      description: "Aminoacidos esenciales completos para maximizar la sintesis de proteinas y la recuperacion muscular. 9 aminoacidos esenciales, Sabor: Cherry Limeade, 30 servicios, Sin azucar, Sintesis de proteinas",
      price: 26990,
      category: "Aminoacidos",
      image: "/images/products/eaa-cellucor.jpg"
    },
    {
      name: "Thermogenic CLA 90 caps",
      description: "Acido linoleico conjugado para mejorar la composicion corporal y reducir la grasa corporal de forma natural. 1000mg CLA por capsula, 90 capsulas, Reduce grasa corporal, No estimulante, 90 servicios",
      price: 11990,
      category: "Quemadores",
      image: "/images/products/cla-star.jpg"
    }
  ];

  console.log('📦 Creando productos...');
  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log(`✅ Creados ${products.length} productos`);

  // Crear usuarios de prueba
  const bcrypt = require('bcryptjs');
  const hashedPassword = await bcrypt.hash('password123', 10);

  const users = [
    {
      email: 'admin@danielec.com',
      password: hashedPassword,
      name: 'Admin DanielEC'
    },
    {
      email: 'cliente1@danielec.com',
      password: hashedPassword,
      name: 'Cliente Uno'
    },
    {
      email: 'cliente2@danielec.com',
      password: hashedPassword,
      name: 'Cliente Dos'
    }
  ];

  for (const user of users) {
    await prisma.user.create({ data: user });
  }

  console.log('✅ Usuarios de prueba creados: admin@danielec.com, cliente1@danielec.com, cliente2@danielec.com / password123');
  console.log('🎉 Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
