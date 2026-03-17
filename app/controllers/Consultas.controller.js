import mysql from 'mysql2/promise';
import bcryptjs from 'bcryptjs';

async function DataUser(req, res) {
    const userLogueado = req.body.email

    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });
        const [userDataRows, fields] = await connection.execute('SELECT * FROM datos_usuarios WHERE correo = ?', [userLogueado]);
        const [perfilRows, perfilFields] = await connection.execute('SELECT id_perfil FROM usuario WHERE username = ?', [userLogueado]);
        connection.end();
        if (userDataRows.length > 0 && perfilRows.length > 0) {
            const userData = userDataRows[0];
            const idPerfil = perfilRows[0].id_perfil;
            const combinedInfo = {
                ...userData,
                id_perfil: idPerfil
            };
            return res.status(200).send({ status: 'Success', message: 'Usuario encontrado', user: combinedInfo });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }
    } catch (error) {
        console.error(error);

        await connection.rollback();
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    }

}



async function ConsultaDatosPersonales(req, res) {
    
    const CorreoUsuario = req.body.email;
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [DataUsuario, fields] = await connection.execute(
            'SELECT du.*, dp.nombre_pais, dr.ciudad, dt.nombre_tipoDocumento ' +
            'FROM datos_usuarios du ' +
            'LEFT JOIN datos_pais dp ON du.id_pais = dp.id_pais ' +
            'LEFT JOIN datos_recidencia dr ON du.id_recidencia = dr.id_recidencia ' +
            'LEFT JOIN datos_tipodocumento dt ON du.id_tipoDocumento = dt.id_tipoDocumento ' +
            'WHERE du.correo = ?',
            [CorreoUsuario]
        );


        connection.end();

        if (DataUsuario.length > 0) {
            const userData = DataUsuario[0];
            return res.status(200).send({ status: 'Success', message: 'Usuario encontrado', user: userData });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }


    } catch (error) {
        console.error(error);

        await connection.rollback();
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    }
}



async function ConsultaDatosPersonalesActualizar(req, res) {

    const IdUsuario = req.body.ID;
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [DataUsuarioRows, fields] = await connection.execute('SELECT * FROM datos_usuarios WHERE id_usuario = ?', [IdUsuario]);


        connection.end();

        if (DataUsuarioRows.length > 0) {
            const userData = DataUsuarioRows[0];
            return res.status(200).send({ status: 'Success', message: 'Usuario encontrado', user: DataUsuarioRows });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }


    } catch (error) {
        console.error(error);

        await connection.rollback();
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    }
}

async function ConsultaDatosPersonalesActualizaradmin(req, res) {

    const IdUsuario = req.body.ID ?? null; // ✅ fix undefined
    console.log('ID recibido:', IdUsuario); // ✅ agrega esto

    let connection; // ✅ fix connection scope
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [DataUsuarioRows] = await connection.execute(
            `SELECT du.*, u.password 
             FROM datos_usuarios du
             INNER JOIN usuario u ON u.id_datos_usuario = du.id_usuario
             WHERE du.id_usuario = ?`,
            [IdUsuario]
        );

        if (DataUsuarioRows.length > 0) {
            return res.status(200).send({ status: 'Success', message: 'Usuario encontrado', user: DataUsuarioRows });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });

    } finally {
        if (connection) connection.end(); // ✅ siempre cerrar
    }
}

async function ConsultaDatosTipoDocumentoActualizar(req, res) {


    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [TipoDocumentoData, fields] = await connection.execute('SELECT * FROM datos_tipodocumento');


        connection.end();

        if (TipoDocumentoData.length > 0) {
            return res.status(200).send({ status: 'Success', message: 'Usuario encontrado', data: TipoDocumentoData });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }


    } catch (error) {
        console.error(error);

        await connection.rollback();
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    }
}

async function ConsultaDatosPaisActualizar(req, res) {


    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [PaisData, fields] = await connection.execute('SELECT * FROM datos_pais');


        connection.end();

        if (PaisData.length > 0) {
            return res.status(200).send({ status: 'Success', message: 'Usuario encontrado', data: PaisData });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }


    } catch (error) {
        console.error(error);

        await connection.rollback();
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    }
}
async function ConsultaDatosResidenciaActualizar(req, res) {


    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [PaisData, fields] = await connection.execute('SELECT * FROM datos_recidencia');


        connection.end();

        if (PaisData.length > 0) {
            return res.status(200).send({ status: 'Success', message: 'Usuario encontrado', data: PaisData });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }


    } catch (error) {
        console.error(error);


        await connection.rollback();
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    }
}

async function ActualizarMisDatos(req, res) {
    const IdUser = req.body.IdUser;
    const NombreUser = req.body.NombreUser;
    const ApellidoUser = req.body.ApellidoUser;
    const EdadUser = req.body.EdadUser;
    const PaisUser = req.body.PaisUser;
    const FechaNacimientoUser = req.body.FechaNacimientoUser;
    const ResidenciaUser = req.body.ResidenciaUser;
    const TipoDocumentoUser = req.body.TipoDocumentoUser;
    const NumeroDocumentoUser = req.body.NumerCedulaUser;
    const TelefonoUser = req.body.TelefonoUser;
    const CorreoUser = req.body.CorreoUser;

    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        await connection.beginTransaction();


        const [result, fields] = await connection.execute(
            'UPDATE datos_usuarios SET Nombre = ?, Apellidos = ?, Edad = ?, id_pais = ?, ' +
            'fecha_nacimiento = ?, id_recidencia = ?, id_tipoDocumento = ?, cedula = ?, ' +
            'telefono = ?, correo = ? WHERE id_usuario = ?',
            [NombreUser, ApellidoUser, EdadUser, PaisUser, FechaNacimientoUser, ResidenciaUser,
                TipoDocumentoUser, NumeroDocumentoUser, TelefonoUser, CorreoUser, IdUser]
        );

        await connection.commit();
        connection.end();

        if (result.affectedRows > 0) {
            return res.status(200).send({ status: 'Success', message: 'Datos actualizados correctamente' });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado o ningún dato actualizado' });
        }

    } catch (error) {
        console.error(error);


        if (connection) {
            await connection.rollback();
            connection.end();
        }

        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    }
}

async function EliminarMisDatos(req, res) {
    const IdUser = req.body.IdUser ?? null;
    const esAdmin = req.body.esAdmin ?? false; // ✅ recibe quién elimina

    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        await connection.beginTransaction();

        // ✅ Primero eliminar del carrito si existe
        await connection.execute(
            'DELETE FROM carrito WHERE id_usuario = ?',
            [IdUser]
        );

        // ✅ Luego eliminar de usuario
        const [resultUsuario] = await connection.execute(
            'DELETE FROM usuario WHERE id_datos_usuario = ?',
            [IdUser]
        );

        // ✅ Por último eliminar de datos_usuarios
        const [resultDatosUsuarios] = await connection.execute(
            'DELETE FROM datos_usuarios WHERE id_usuario = ?',
            [IdUser]
        );

        await connection.commit();

        if (resultDatosUsuarios.affectedRows > 0 || resultUsuario.affectedRows > 0) {
            return res.status(200).send({ status: 'Success', message: 'Usuario eliminado correctamente' });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }

    } catch (error) {
        console.error(error);
        if (connection) await connection.rollback();
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });

    } finally {
        if (connection) connection.end();
    }
}


async function Actualizarfoto(req, res) {
    const IdUser = req.body.IdUser;
    const file = req.file;

    console.log('ID del Usuario:', IdUser);
    console.log('Archivo:', file);

    if (!IdUser || !file) {
        console.log('Datos faltantes: ', { IdUser, file });
        return res.status(400).json({ status: 'Error', message: 'Faltan datos' });
    }

    let connection;

    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log('Conexión a la base de datos establecida');

        const [result] = await connection.query(
            'UPDATE datos_usuarios SET Foto = ? WHERE id_usuario = ?',
            [file.buffer, IdUser]
        );

        console.log('Resultado de la consulta:', result);

        if (result.affectedRows > 0) {
            res.json({ status: 'Success', message: 'Foto actualizada correctamente' });
        } else {
            res.status(404).json({ status: 'Error', message: 'Usuario no encontrado' });
        }
    } catch (error) {
        console.error('Error al actualizar la foto:', error.message);
        res.status(500).json({ status: 'Error', message: 'Error al actualizar la foto' });
    } finally {
        if (connection) {
            await connection.end();
        }
    }
    
}
/*

async function CrearUsuarioNuevo(req, res) {

    const {
        NombreUser,
        ApellidoUser,
        EdadUser,
        PaisUser
        FechaNacimientoUser,
        ResidenciaUser,
        TipoDocumentoUser,
        NumerCedulaUser,
        TelefonoUser,
        CorreoUser,
        PasswordUser
    } = req.body;

    console.log("Datos recibidos:", req.body);

    if (
        !NombreUser ||
        !ApellidoUser ||
        !EdadUser ||
        !PaisUser ||
        !FechaNacimientoUser ||
        !ResidenciaUser ||
        !TipoDocumentoUser ||
        !NumerCedulaUser ||
        !TelefonoUser ||
        !CorreoUser ||
        !PasswordUser
    ) {
        return res.status(400).json({
            status: "Error",
            message: "Faltan datos obligatorios"
        });
    }

    let connection;

    try {

        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log("Conectado a la base de datos");

        const [result] = await connection.query(
            `INSERT INTO datos_usuarios
(Nombre, 
Apellidos, 
Edad, 
id_pais )
VALUES (?, ?, ?, ?)`,
            [
                NombreUser,
                ApellidoUser,
                EdadUser,
                PaisUser
                FechaNacimientoUser,
                ResidenciaUser,
                TipoDocumentoUser,
                NumerCedulaUser,
                TelefonoUser,
                CorreoUser,
                PasswordUser
            ]
        );
fecha_nacimiento, 
id_recidencia, 
cedula, 
id_tipoDocumento, 
telefono, 
correo
        console.log("Resultado del INSERT:", result);

        if (result.affectedRows > 0) {
            res.json({
                status: "Success",
                message: "Usuario creado correctamente"
            });
        } else {
            res.status(400).json({
                status: "Error",
                message: "No se pudo crear el usuario"
            });
        }

    } catch (error) {

        console.error("Error al crear usuario:", error.message);

        res.status(500).json({
            status: "Error",
            message: "Error en el servidor"
        });

    } finally {

        if (connection) {
            await connection.end();
        }

    }
}*/

async function CrearUsuarioNuevo(req, res) {

    const { NombreUser, ApellidoUser, EdadUser, PaisUser, CorreoUser,
            TipoDocumentoUser, TelefonoUser, NumerCedulaUser, ResidenciaUser, FechaNacimientoUser, PasswordUser
     } = req.body;

    console.log("Datos recibidos:", req.body);

    // Validación básica
    if (!NombreUser || !ApellidoUser || !EdadUser || !PaisUser) {
        return res.status(400).json({
            status: "Error",
            message: "Faltan datos obligatorios"
        });
    }

    let connection;

    try {

        // Conexión a la base de datos
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log("Conectado a la base de datos");
        const passwordHash = await bcryptjs.hash(PasswordUser, 10);

        // Consulta INSERT
        const [result] = await connection.query(
            `INSERT INTO datos_usuarios
            (Nombre, Apellidos, Edad, id_pais, correo, id_tipoDocumento, telefono, cedula, id_recidencia, fecha_nacimiento )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                NombreUser,
                ApellidoUser,
                EdadUser,
                PaisUser,
                CorreoUser,
                TipoDocumentoUser,
                TelefonoUser, 
                NumerCedulaUser,
                ResidenciaUser,
                FechaNacimientoUser
            ]
        );

        const idUsuarioCreado = result.insertId;

await connection.query(
`INSERT INTO usuario
(username, password, id_datos_usuario, id_perfil)
VALUES (?, ?, ?, ?)`,
[
CorreoUser,
passwordHash,
idUsuarioCreado,
2
]
);

        console.log("Resultado del INSERT:", result);

        if (result.affectedRows > 0) {
            return res.json({
                status: "Success",
                message: "Usuario creado correctamente"
            });
        }

        return res.status(400).json({
            status: "Error",
            message: "No se pudo crear el usuario"
        });

    } catch (error) {

        console.error("Error al crear usuario:", error);

        return res.status(500).json({
            status: "Error",
            message: "Error en el servidor"
        });

    } finally {

        if (connection) {
            await connection.end();
        }

    }
}





async function ConsultarUsuarios(req, res) {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [DataUsuarios] = await connection.execute(
            'SELECT du.*, dp.nombre_pais, dr.ciudad, dt.nombre_tipoDocumento ' +
            'FROM datos_usuarios du ' +
            'LEFT JOIN datos_pais dp ON du.id_pais = dp.id_pais ' +
            'LEFT JOIN datos_recidencia dr ON du.id_recidencia = dr.id_recidencia ' +
            'LEFT JOIN datos_tipodocumento dt ON du.id_tipoDocumento = dt.id_tipoDocumento'
            // ✅ Sin WHERE — trae todos los registros
        );

        if (DataUsuarios.length > 0) {
            return res.status(200).send({ status: 'Success', message: 'Usuarios encontrados', users: DataUsuarios });
        } else {
            return res.status(404).send({ status: 'Error', message: 'No hay usuarios registrados' });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });

    } finally {
        if (connection) connection.end();
    }
}


async function ActualizarDatosPersonalesActualizaradmin(req, res) {
    const IdUser = req.body.IdUsuarios ?? null;
    const NombreUser = req.body.NombreUsuarios ?? null;
    const ApellidoUser = req.body.ApellidoUsuarios ?? null;
    const EdadUser = req.body.EdadUsuarios ?? null;
    const PaisUser = req.body.PaisUsuarios ?? null;
    const FechaNacimientoUser = req.body.FechaNacimientoUsuarios ?? null;
    const ResidenciaUser = req.body.ResidenciaUsuarios ?? null;
    const TipoDocumentoUser = req.body.TipoDocumentoUsuarios ?? null;
    const NumeroDocumentoUser = req.body.NumerCedulaUsuarios ?? null;
    const TelefonoUser = req.body.TelefonoUsuarios ?? null;
    const CorreoUser = req.body.CorreoUsuarios ?? null;
    const ContraseñaNewUser = req.body.ContraseñaNuevaUsuarios ?? null;

    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        await connection.beginTransaction();

        const [result] = await connection.execute(
            'UPDATE datos_usuarios SET Nombre = ?, Apellidos = ?, Edad = ?, id_pais = ?, ' +
            'fecha_nacimiento = ?, id_recidencia = ?, id_tipoDocumento = ?, cedula = ?, ' +
            'telefono = ?, correo = ? WHERE id_usuario = ?',
            [NombreUser, ApellidoUser, EdadUser, PaisUser, FechaNacimientoUser, ResidenciaUser,
                TipoDocumentoUser, NumeroDocumentoUser, TelefonoUser, CorreoUser, IdUser]
        );

        if (ContraseñaNewUser && ContraseñaNewUser.trim() !== '') {
            const passwordEncriptado = await bcryptjs.hash(ContraseñaNewUser, 10);
            await connection.execute(
                'UPDATE usuario SET password = ? WHERE id_datos_usuario = ?',
                [passwordEncriptado, IdUser]
            );
        }

        await connection.commit();

        if (result.affectedRows > 0) {
            return res.status(200).send({ status: 'Success', message: 'Datos actualizados correctamente' });
            
        } else {
            return res.status(404).send({ status: 'Error', message: 'Usuario no encontrado' });
        }

    } catch (error) {
        console.error(error);
        if (connection) await connection.rollback();
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });

    } finally {
        if (connection) connection.end();
    }
}



////////////////////////////////////////////////////////////////////////
// ── CONSULTAR PRODUCTOS ────────────────────────────

async function ConsultarProductos(req, res) {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [productos] = await connection.execute(
            'SELECT * FROM productos WHERE estado = 1 ORDER BY id_producto ASC'
        );

        return res.status(200).send({ status: 'Success', productos });

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    } finally {
        if (connection) connection.end();
    }
}

// ── AGREGAR AL CARRITO ─────────────────────────────

async function AgregarAlCarrito(req, res) {
    const id_usuario  = req.body.id_usuario  ?? null;
    const id_producto = req.body.id_producto ?? null;
    const cantidad    = req.body.cantidad    ?? 1;

    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        // Si ya existe ese producto en el carrito del usuario, suma la cantidad
        const [existe] = await connection.execute(
            'SELECT * FROM carrito WHERE id_usuario = ? AND id_producto = ?',
            [id_usuario, id_producto]
        );

        if (existe.length > 0) {
            await connection.execute(
                'UPDATE carrito SET cantidad = cantidad + ? WHERE id_usuario = ? AND id_producto = ?',
                [cantidad, id_usuario, id_producto]
            );
            return res.status(200).send({
                status: 'Success',
                message: 'Cantidad actualizada',
                id_carrito: existe[0].id_carrito
            });
        }

        // Si no existe, lo inserta
        const [result] = await connection.execute(
            'INSERT INTO carrito (id_usuario, id_producto, cantidad, fecha_agregado) VALUES (?, ?, ?, NOW())',
            [id_usuario, id_producto, cantidad]
        );

        return res.status(200).send({
            status: 'Success',
            message: 'Producto agregado al carrito',
            id_carrito: result.insertId
        });

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    } finally {
        if (connection) connection.end();
    }
}

// ── CONSULTAR CARRITO ──────────────────────────────

async function ConsultarCarrito(req, res) {
    const id_usuario = req.query.id_usuario ?? null;

    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [carrito] = await connection.execute(
            `SELECT c.id_carrito, c.id_usuario, c.id_producto, c.cantidad,
                    p.nombre_producto, p.precio, p.descripcion
             FROM carrito c
             INNER JOIN productos p ON p.id_producto = c.id_producto
             WHERE c.id_usuario = ?`,
            [id_usuario]
        );

        return res.status(200).send({ status: 'Success', carrito });

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    } finally {
        if (connection) connection.end();
    }
}

// ── ELIMINAR DEL CARRITO ───────────────────────────

async function EliminarDelCarrito(req, res) {
    const id_carrito = req.body.id_carrito ?? null;

    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [result] = await connection.execute(
            'DELETE FROM carrito WHERE id_carrito = ?',
            [id_carrito]
        );

        if (result.affectedRows > 0) {
            return res.status(200).send({ status: 'Success', message: 'Producto eliminado del carrito' });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Item no encontrado' });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    } finally {
        if (connection) connection.end();
    }
}


///------------- administrador productos

// ── CREAR PRODUCTO ─────────────────────────────────

async function CrearProducto(req, res) {
    const nombre_producto = req.body.nombre_producto ?? null;
    const descripcion     = req.body.descripcion     ?? null;
    const precio          = req.body.precio          ?? null;
    const stock           = req.body.stock           ?? 0;

    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [result] = await connection.execute(
            'INSERT INTO productos (nombre_producto, descripcion, precio, stock, estado) VALUES (?, ?, ?, ?, 1)',
            [nombre_producto, descripcion, precio, stock]
        );

        return res.status(200).send({ status: 'Success', message: 'Producto creado', id_producto: result.insertId });

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    } finally {
        if (connection) connection.end();
    }
}

// ── ACTUALIZAR PRODUCTO ────────────────────────────

async function ActualizarProducto(req, res) {
    const id_producto     = req.body.id_producto     ?? null;
    const nombre_producto = req.body.nombre_producto ?? null;
    const descripcion     = req.body.descripcion     ?? null;
    const precio          = req.body.precio          ?? null;
    const stock           = req.body.stock           ?? null;
    const estado          = req.body.estado          ?? 1;

    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [result] = await connection.execute(
            'UPDATE productos SET nombre_producto=?, descripcion=?, precio=?, stock=?, estado=? WHERE id_producto=?',
            [nombre_producto, descripcion, precio, stock, estado, id_producto]
        );

        if (result.affectedRows > 0) {
            return res.status(200).send({ status: 'Success', message: 'Producto actualizado' });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Producto no encontrado' });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    } finally {
        if (connection) connection.end();
    }
}

// ── ELIMINAR PRODUCTO ──────────────────────────────

async function EliminarProducto(req, res) {
    const id_producto = req.body.id_producto ?? null;

    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [result] = await connection.execute(
            'DELETE FROM productos WHERE id_producto = ?',
            [id_producto]
        );

        if (result.affectedRows > 0) {
            return res.status(200).send({ status: 'Success', message: 'Producto eliminado' });
        } else {
            return res.status(404).send({ status: 'Error', message: 'Producto no encontrado' });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).send({ status: 'Error', message: 'Error interno del servidor' });
    } finally {
        if (connection) connection.end();
    }
}


export const methods = {
    DataUser,
    ConsultaDatosPersonales,
    ConsultaDatosPersonalesActualizar,
    ConsultaDatosTipoDocumentoActualizar,
    ConsultaDatosPaisActualizar,
    ConsultaDatosResidenciaActualizar,
    ActualizarMisDatos,
    EliminarMisDatos,
    Actualizarfoto,
    CrearUsuarioNuevo,
    ConsultarUsuarios,
    ConsultaDatosPersonalesActualizaradmin,
    ActualizarDatosPersonalesActualizaradmin,
    //carrito y productos usuario
    ConsultarProductos,
    AgregarAlCarrito,
    ConsultarCarrito,
    EliminarDelCarrito,
//carrito y productos ADministrador 
    CrearProducto,
    ActualizarProducto,
    EliminarProducto
}
