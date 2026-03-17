CREATE DATABASE  IF NOT EXISTS `registroflex` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `registroflex`;
-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: localhost    Database: registroflex
-- ------------------------------------------------------
-- Server version	8.0.36

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `carrito`
--

DROP TABLE IF EXISTS `carrito`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carrito` (
  `id_carrito` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `id_producto` int NOT NULL,
  `cantidad` int DEFAULT '1',
  `fecha_agregado` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_carrito`),
  KEY `id_producto` (`id_producto`),
  KEY `fk_carrito_datos_usuario` (`id_usuario`),
  CONSTRAINT `carrito_ibfk_2` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON DELETE CASCADE,
  CONSTRAINT `fk_carrito_datos_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `datos_usuarios` (`id_usuario`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrito`
--

LOCK TABLES `carrito` WRITE;
/*!40000 ALTER TABLE `carrito` DISABLE KEYS */;
/*!40000 ALTER TABLE `carrito` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `datos_pais`
--

DROP TABLE IF EXISTS `datos_pais`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `datos_pais` (
  `id_pais` int NOT NULL,
  `nombre_pais` varchar(50) NOT NULL,
  PRIMARY KEY (`id_pais`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `datos_pais`
--

LOCK TABLES `datos_pais` WRITE;
/*!40000 ALTER TABLE `datos_pais` DISABLE KEYS */;
INSERT INTO `datos_pais` VALUES (1,'Colombia'),(2,'España'),(3,'Brasil');
/*!40000 ALTER TABLE `datos_pais` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `datos_recidencia`
--

DROP TABLE IF EXISTS `datos_recidencia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `datos_recidencia` (
  `id_recidencia` int NOT NULL AUTO_INCREMENT,
  `id_pais` int DEFAULT NULL,
  `ciudad` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id_recidencia`),
  KEY `id_pais` (`id_pais`),
  CONSTRAINT `datos_recidencia_ibfk_1` FOREIGN KEY (`id_pais`) REFERENCES `datos_pais` (`id_pais`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `datos_recidencia`
--

LOCK TABLES `datos_recidencia` WRITE;
/*!40000 ALTER TABLE `datos_recidencia` DISABLE KEYS */;
INSERT INTO `datos_recidencia` VALUES (1,1,'Bogotá'),(2,1,'Medellin'),(3,1,'Bucaramanga'),(4,2,'Madrid'),(5,2,'Valencia'),(6,2,'Barcelona'),(7,3,'Río de Janeiro'),(8,3,'São Paulo'),(9,3,'Belo Horizonte');
/*!40000 ALTER TABLE `datos_recidencia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `datos_tipodocumento`
--

DROP TABLE IF EXISTS `datos_tipodocumento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `datos_tipodocumento` (
  `id_tipoDocumento` int NOT NULL,
  `nombre_tipoDocumento` varchar(50) NOT NULL,
  PRIMARY KEY (`id_tipoDocumento`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `datos_tipodocumento`
--

LOCK TABLES `datos_tipodocumento` WRITE;
/*!40000 ALTER TABLE `datos_tipodocumento` DISABLE KEYS */;
INSERT INTO `datos_tipodocumento` VALUES (1,'Cédula de Ciudadanía'),(2,'Pasaporte'),(3,'Tarjeta de identidad');
/*!40000 ALTER TABLE `datos_tipodocumento` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `datos_usuarios`
--

DROP TABLE IF EXISTS `datos_usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `datos_usuarios` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `Foto` mediumblob,
  `Nombre` varchar(50) NOT NULL,
  `Apellidos` varchar(50) NOT NULL,
  `Edad` int DEFAULT NULL,
  `id_pais` int DEFAULT NULL,
  `fecha_nacimiento` date DEFAULT NULL,
  `id_recidencia` int DEFAULT NULL,
  `cedula` varchar(20) DEFAULT NULL,
  `id_tipoDocumento` int DEFAULT NULL,
  `telefono` varchar(15) DEFAULT NULL,
  `correo` varchar(50) NOT NULL,
  PRIMARY KEY (`id_usuario`),
  KEY `id_recidencia` (`id_recidencia`),
  KEY `id_tipoDocumento` (`id_tipoDocumento`),
  KEY `fk_id_pais` (`id_pais`),
  CONSTRAINT `datos_usuarios_ibfk_1` FOREIGN KEY (`id_pais`) REFERENCES `datos_pais` (`id_pais`),
  CONSTRAINT `datos_usuarios_ibfk_2` FOREIGN KEY (`id_recidencia`) REFERENCES `datos_recidencia` (`id_recidencia`),
  CONSTRAINT `datos_usuarios_ibfk_3` FOREIGN KEY (`id_tipoDocumento`) REFERENCES `datos_tipodocumento` (`id_tipoDocumento`),
  CONSTRAINT `fk_id_pais` FOREIGN KEY (`id_pais`) REFERENCES `datos_pais` (`id_pais`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `datos_usuarios`
--

LOCK TABLES `datos_usuarios` WRITE;
/*!40000 ALTER TABLE `datos_usuarios` DISABLE KEYS */;
INSERT INTO `datos_usuarios` VALUES (1,NULL,'Admin','Admin',NULL,NULL,NULL,NULL,'111111111',1,NULL,'Admin@pruebas.com');
/*!40000 ALTER TABLE `datos_usuarios` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `perfiles`
--

DROP TABLE IF EXISTS `perfiles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `perfiles` (
  `id_perfil` int NOT NULL AUTO_INCREMENT,
  `nombre_perfil` varchar(50) NOT NULL,
  PRIMARY KEY (`id_perfil`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `perfiles`
--

LOCK TABLES `perfiles` WRITE;
/*!40000 ALTER TABLE `perfiles` DISABLE KEYS */;
INSERT INTO `perfiles` VALUES (1,'administrador'),(2,'usuario');
/*!40000 ALTER TABLE `perfiles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productos`
--

DROP TABLE IF EXISTS `productos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productos` (
  `id_producto` int NOT NULL AUTO_INCREMENT,
  `nombre_producto` varchar(100) NOT NULL,
  `descripcion` text,
  `precio` decimal(10,2) NOT NULL,
  `stock` int DEFAULT '0',
  `estado` tinyint DEFAULT '1',
  PRIMARY KEY (`id_producto`)
) ENGINE=InnoDB AUTO_INCREMENT=52 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos`
--

LOCK TABLES `productos` WRITE;
/*!40000 ALTER TABLE `productos` DISABLE KEYS */;
INSERT INTO `productos` VALUES (1,'iPhone 15 Pro','Smartphone Apple con chip A17 Pro, pantalla Super Retina XDR 6.1\"',4500000.00,15,0),(2,'Samsung Galaxy S24 Ultra','Smartphone Samsung con S Pen, cámara 200MP y pantalla Dynamic AMOLED 6.8\"',4200000.00,12,1),(3,'MacBook Pro 14\"','Laptop Apple con chip M3 Pro, 18GB RAM, SSD 512GB',8900000.00,8,1),(4,'Dell XPS 15','Laptop Dell con Intel Core i7, 16GB RAM, SSD 512GB, pantalla OLED 15.6\"',4500000.00,10,1),(5,'iPad Pro 12.9\"','Tablet Apple con chip M2, pantalla Liquid Retina XDR, 256GB',5200000.00,20,1),(7,'AirPods Pro 2','Auriculares inalámbricos Apple con cancelación activa de ruido y audio espacial',1200000.00,30,1),(8,'Sony WH-1000XM5','Auriculares over-ear con cancelación de ruido líder en la industria, 30h batería',1100000.00,25,1),(9,'Apple Watch Series 9','Smartwatch con chip S9, pantalla Always-On Retina, GPS y monitoreo de salud',1800000.00,22,1),(10,'Samsung Galaxy Watch 6','Smartwatch con monitoreo avanzado de salud, pantalla Super AMOLED 1.5\"',1200000.00,20,1),(11,'LG OLED C3 55\"','Televisor OLED 4K con procesador α9 Gen6 AI, Dolby Vision y webOS 23',5800000.00,6,1),(12,'Samsung Neo QLED 65\"','Televisor QLED 4K con tecnología Neo Quantum, 120Hz y Smart TV',6200000.00,5,1),(13,'PlayStation 5','Consola Sony con SSD ultrarrápido, ray tracing y control DualSense',2800000.00,10,1),(14,'Xbox Series X','Consola Microsoft con 12 teraflops, 4K a 60fps y retrocompatibilidad',2600000.00,10,1),(15,'Nintendo Switch OLED','Consola híbrida con pantalla OLED 7\", 64GB y modo portátil/TV',1500000.00,15,1),(16,'Logitech MX Master 3S','Mouse inalámbrico premium con sensor 8000 DPI y scroll electromagnético',420000.00,40,1),(17,'Keychron K2 Pro','Teclado mecánico inalámbrico compacto con switches Gateron y retroiluminación RGB',380000.00,35,1),(18,'Monitor LG UltraWide 34\"','Monitor curvo 21:9 con resolución QHD, 144Hz y panel IPS',2100000.00,12,1),(19,'Monitor Samsung Odyssey G7','Monitor gaming curvo 32\" QLED, 240Hz, 1ms y resolución QHD',2400000.00,8,1),(20,'GoPro Hero 12','Cámara de acción 5.3K, resistente al agua hasta 10m, estabilización HyperSmooth',1600000.00,20,1),(21,'DJI Mini 4 Pro','Dron con cámara 4K HDR, tiempo de vuelo 34 min y peso inferior a 249g',3800000.00,7,1),(22,'Kindle Paperwhite','E-reader con pantalla 6.8\" sin reflejos, luz cálida ajustable y resistente al agua',480000.00,50,1),(23,'Bose SoundLink Max','Parlante Bluetooth portátil con sonido 360°, 20h batería y resistencia al agua IP67',900000.00,25,1),(24,'JBL PartyBox 310','Parlante portátil potente con luces dinámicas, 18h batería y sonido JBL Pro',1800000.00,12,1),(25,'Raspberry Pi 5','Microcomputador de placa única con procesador ARM Cortex-A76, 8GB RAM',320000.00,45,1),(26,'Arduino Mega 2560','Microcontrolador con 54 pines digitales, 16 analógicos y 256KB flash',95000.00,60,1),(27,'Disco Duro Seagate 4TB','Disco duro externo USB 3.0, compatible con PC y Mac, hasta 140MB/s',380000.00,30,1),(28,'SSD Samsung 970 EVO 1TB','Unidad de estado sólido NVMe M.2 con velocidad de lectura 3500MB/s',420000.00,35,1),(29,'Router TP-Link Archer AX73','Router WiFi 6 AX5400, banda dual, cobertura hasta 250m² y 8 antenas',420000.00,28,1),(30,'Webcam Logitech C920','Webcam Full HD 1080p, micrófono estéreo y corrección automática de luz',280000.00,40,1),(31,'Ring Video Doorbell 4','Timbre inteligente con cámara 1080p, visión nocturna y detección de movimiento',650000.00,18,1),(32,'Philips Hue Starter Kit','Kit de 3 bombillas inteligentes LED con hub, compatible con Alexa y Google',380000.00,25,1),(33,'Amazon Echo Dot 5','Altavoz inteligente con Alexa, sonido mejorado y sensor de temperatura',220000.00,50,1),(34,'Google Nest Hub 2','Pantalla inteligente 7\" con Google Assistant, control del hogar y monitor de sueño',480000.00,20,1),(35,'Impresora HP LaserJet Pro','Impresora láser monocromática, WiFi, 30ppm y compatible con HP Smart',980000.00,15,1),(36,'Impresora Epson EcoTank L3250','Impresora multifunción con sistema de tanque, WiFi y bajo costo por página',780000.00,18,1),(37,'Tarjeta Gráfica RTX 4070','GPU NVIDIA con 12GB GDDR6X, DLSS 3 y ray tracing para gaming y creación',3200000.00,8,1),(38,'Procesador Intel Core i9-13900K','CPU de 24 núcleos, 5.8GHz turbo, ideal para gaming y workstation',2100000.00,10,1),(39,'RAM Corsair Vengeance 32GB','Memoria DDR5 5600MHz, kit de 2x16GB con perfil XMP 3.0',480000.00,30,1),(40,'Fuente de Poder Corsair 850W','PSU modular 80 Plus Gold, protección contra sobretensión y bajo ruido',420000.00,20,1),(41,'Case NZXT H510','Gabinete ATX compacto con panel de vidrio templado, 2 ventiladores incluidos',350000.00,22,1),(42,'Cooler Noctua NH-D15','Disipador de CPU de doble torre con 2 ventiladores NF-A15, bajo ruido',280000.00,25,1),(43,'UPS APC 1500VA','Sistema de alimentación ininterrumpida con 8 salidas, AVR y protección contra picos',680000.00,12,1),(44,'Estabilizador de Imagen DJI OM 6','Gimbal para smartphone con seguimiento inteligente, 3 ejes y batería 6.4h',620000.00,15,1),(45,'Lente Canon 50mm f/1.8','Lente fijo para cámaras Canon EF con apertura f/1.8, ideal para retratos',580000.00,18,1),(46,'Micrófono Blue Yeti','Micrófono USB condensador con 4 patrones polares, ideal para streaming y podcast',480000.00,20,1),(47,'Capturadora Elgato HD60 X','Tarjeta de captura 4K60 HDR para streaming y grabación de consolas',780000.00,12,1),(48,'Silla Gamer DXRacer Formula','Silla ergonómica con soporte lumbar, reposabrazos 4D y reclinable 135°',1200000.00,10,1),(49,'Escritorio Flexispot E7','Escritorio eléctrico ajustable en altura, tablero 160x80cm y motor silencioso',1800000.00,8,1),(51,'produto de prueba','produto de pruebaproduto de pruebaproduto de pruebaproduto de pruebaproduto de pruebaproduto de pruebaproduto de prueba',1000.00,1,0);
/*!40000 ALTER TABLE `productos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `id_datos_usuario` int DEFAULT NULL,
  `id_perfil` int DEFAULT NULL,
  PRIMARY KEY (`id_usuario`),
  KEY `id_datos_usuario` (`id_datos_usuario`),
  KEY `id_perfil` (`id_perfil`),
  CONSTRAINT `usuario_ibfk_1` FOREIGN KEY (`id_datos_usuario`) REFERENCES `datos_usuarios` (`id_usuario`),
  CONSTRAINT `usuario_ibfk_2` FOREIGN KEY (`id_perfil`) REFERENCES `perfiles` (`id_perfil`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (1,'Admin@pruebas.com','$2a$05$Y.CzHS86kJlvGs10buZMv.nm.X/CEfiZZfq92wycW/ySZHhl2qNRu',1,1);
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-16 18:51:31
