$(document).ready(function () {
    DataUsurioLogueado();
   
    
    ConsultarTipoDocumentoNuevouser();
    ConsultarResidenciaUserNuevo();
    ConsultarPaisUserNuevo();
     

});


$('#OpcionCrearUsuarioNuevoMenu').click(function () {
    $('#DivCrearUsuario').show();
    $('#DivConsultarUsuarios').hide();
    $('#DivConsultarUsuarioGeneral').hide();
    $('#DivProductos').hide();
    $('#DivGestionProductos').hide(); 
});

$('#DivConsultarUsuarioMenu').click(function () {
    $('#DivCrearUsuario').hide();
    $('#DivConsultarUsuarios').show();
    $('#DivConsultarUsuarioGeneral').hide();
    $('#DivProductos').hide();
    $('#DivGestionProductos').hide(); 
});

$('#UausrioGeneralMenu').click(function () {
    $('#DivCrearUsuario').hide();
    $('#DivConsultarUsuarios').hide();
    $('#DivConsultarUsuarioGeneral').show();
    $('#DivProductos').hide();
    $('#DivGestionProductos').hide(); 
});


document.getElementById("BotonCerrarLogueo").addEventListener("click", () => {
    Swal.fire({
        title: "¿Estás seguro de cerrar sesión?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí"
    }).then((result) => {
        if (result.isConfirmed) {
            document.cookie = 'jwt=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
            document.location.href = "/";
        } else {
            Swal.fire({
                title: "Cancelado",
                text: "Tu sesión no se ha cerrado.",
                icon: "info"
            });
        }
    });

});

function toggleSubMenu() {
    var submenu = document.querySelector('.sidebar-submenu');
    submenu.style.display = (submenu.style.display === 'none' || submenu.style.display === '') ? 'block' : 'none';

}


function toggleSubMenu2() {
    var submenu2 = document.querySelector('.sidebar-submenu2');
    submenu2.style.display = (submenu2.style.display === 'none' || submenu2.style.display === '') ? 'block' : 'none';
}


function openNav() {
    document.getElementById("mySidebar").style.width = "260px";
    document.getElementById("main").style.marginLeft = "260px";

}

function closeNav() {
    document.getElementById("mySidebar").style.width = "0";
    document.getElementById("main").style.marginLeft = "0";
}


async function DataUsurioLogueado() {
    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
        Swal.fire({
            title: 'Error',
            text: 'Error Interno por favor Intenta Nuevamente',
            icon: 'warning',
        });
    } else {

        const res = await fetch("http://localhost:4000/api/ConsultaDataUser", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: storedUser,
            })
        });

        if (res.ok) {
            const resJson = await res.json();
            if (resJson.status === 'Success') {
                const userInfo = resJson.user;
                console.log(userInfo);
                const userIdperfil = userInfo.id_perfil;
                const perfil = await ConsultaDataPerfil(userIdperfil, userInfo, userInfo.id_usuario, userInfo.Foto);
                CargarCarrito();
            } else {
                Swal.fire({
                    title: 'Error',
                    text: 'Usuario no encontrado',
                    icon: 'error',
                });
            }
        } else {
            Swal.fire({
                title: 'Error',
                text: 'Error en la solicitud al servidor',
                icon: 'error',
            });
        }

    }
}


async function ConsultaDataPerfil(userIdperfil, userInfo, idUsuario, Foto) {
    document.getElementById('NombreUsuario').innerHTML = `${userInfo.Nombre} ${userInfo.Apellidos}`;
    document.getElementById('CorreoUsuario').innerHTML = userInfo.correo;
    document.getElementById('IdUsuarioBanner').innerHTML = idUsuario;

const imgElement = document.getElementById('ImagenUsadaId');

if (!Foto) {
    // Si Foto es null, undefined o cualquier valor falsy
    const defaultImageURL = "foto_user.png";
    if (imgElement) {
        imgElement.src = defaultImageURL;
        imgElement.alt = "Foto de usuario predeterminada";
    }
    console.log('Foto no proporcionada; se muestra imagen predeterminada.');
} else if (Foto.data) {
    try {
        // Buffer a Array de bytes
        const byteArray = new Uint8Array(Foto.data);
        // Convierte el Array de bytes a una cadena base64
        const base64String = btoa(String.fromCharCode(...byteArray));
        // Crea una URL de datos para la imagen
        const dataURL = `data:image/png;base64,${base64String}`;
        
        if (imgElement) {
            imgElement.src = dataURL;
            imgElement.alt = "Foto de usuario";
        }
        console.log('Foto procesada correctamente.');
    } catch (error) {
        console.error('Error al procesar la foto:', error);
    }
} else {
    console.warn('No se proporcionó una foto válida.');
}


    // Manejo de perfiles
    switch (userIdperfil) {
        case 1:
            $('#OpcionesUsuario').show();
            $('#OpcionesAdmin').show();
            Swal.fire({
                title: 'Bienvenid@ a RegistroFlex',
                text: `${userInfo.Nombre} ${userInfo.Apellidos}`,
                icon: 'success',
            });
            break;
        case 2:
            $('#OpcionesAdmin').hide();
            $('#OpcionesUsuario').show();
            Swal.fire({
                title: 'Bienvenid@ a RegistroFlex',
                text: `${userInfo.Nombre} ${userInfo.Apellidos}`,
                icon: 'success',
            });
            break;
        default:
            $('#OpcionesAdmin').hide();
            $('#OpcionesUsuario').hide();
            Swal.fire({
                title: 'Error',
                text: 'Su usuario no tiene perfil en la página RegistroFlex, por favor contacte al administrador del sitio web.',
                icon: 'info',
            });
            break;
    }
}



function EliminarDataTableMiInformacion() {
    if ($.fn.DataTable.isDataTable('#MiInformacion')) {
        $('#MiInformacion').DataTable().destroy();
    }
    $('#MiInformacion tbody').empty();
    ConsultarDatosPersonales();
}

async function ConsultarDatosPersonales() {
    const CorreoUsuario = localStorage.getItem('user');


    if (!CorreoUsuario) {
        Swal.fire({
            title: 'Error',
            text: 'Error Interno de consulta por favor Intenta Nuevamente',
            icon: 'warning',
        });
    } else {

        const res = await fetch("http://localhost:4000/api/ConsultaDatosPersonales", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: CorreoUsuario,
            })
        });

        if (res.ok) {
            const resJson = await res.json();
            // console.log('Aqui respuesta de la onfo encontrada');
            // console.log(resJson);
            if (resJson.status === 'Success') {
                const VariableIdUsuario = resJson.user.id_usuario;
                const VariableNombre = resJson.user.Nombre;
                const VariableApellidos = resJson.user.Apellidos;
                const VariableEdad = resJson.user.Edad;
                const VariableIdPais = resJson.user.id_pais;
                const VariableNombrePais = resJson.user.nombre_pais;
                const VariableFechaNacimiento = resJson.user.fecha_nacimiento;
                const fechaFormateada = new Date(VariableFechaNacimiento).toLocaleDateString('es-ES');
                const VariableIdRecidencia = resJson.user.id_recidencia;
                const VariableCiudad = resJson.user.ciudad;
                const VariableIdDocumento = resJson.user.id_tipoDocumento;
                const VariableNombreTipoDocumento = resJson.user.nombre_tipoDocumento;
                const VariableCedula = resJson.user.cedula;
                const VariableTelefono = resJson.user.telefono;
                const VariableCorreo = resJson.user.correo;
                

                var html = '<tr>' +

                    '<td>' + VariableIdUsuario + '</td>' +
                    '<td>' + VariableNombre + '</td>' +
                    '<td>' + VariableApellidos + '</td>' +
                    '<td>' + VariableEdad + '</td>' +
                    '<td>' + VariableIdPais + '</td>' +
                    '<td>' + VariableNombrePais + '</td>' +
                    '<td>' + fechaFormateada + '</td>' +
                    '<td>' + VariableIdRecidencia + '</td>' +
                    '<td>' + VariableCiudad + '</td>' +
                    '<td>' + VariableIdDocumento + '</td>' +
                    '<td>' + VariableNombreTipoDocumento + '</td>' +
                    '<td>' + VariableCedula + '</td>' +
                    '<td>' + VariableTelefono + '</td>' +
                    '<td>' + VariableCorreo + '</td>' +
                    '<td><center><i class="fa fa-edit" data-toggle="modal" data-target="#ModalEditarMisDatos" onclick="editInformacion(' + VariableIdUsuario + ')"role="button"></i>' + ' - ' + '<i class="fa fa-trash" onclick="EliminarDatosUsuarioFormulario(' + VariableIdUsuario + ')" role="button"></i></td>' +

                    '</tr>';

                var idTabla = document.getElementById('MiInformacionTbody');
                idTabla.insertAdjacentHTML('beforeend', html);



            } else {
                Swal.fire({
                    title: 'Error',
                    text: 'Usuario no encontrado',
                    icon: 'error',
                });
            }
        } else {
            Swal.fire({
                title: 'Error',
                text: 'Error en la solicitud al servidor',
                icon: 'error',
            });
        }
    }
    DatatableMiIfnfromacion();
}


function DatatableMiIfnfromacion() {

    $("#MiInformacion").DataTable({
        destroy: true,
        responseve:true,
        lengthMenu: [
            [-1, 10, 25, 50],
            ["Todo", 10, 25, 50],
        ],
        language: {
           "sProcessing":     "Procesando...",
        "sLengthMenu":     "Mostrar _MENU_ registros",
        "sZeroRecords":    "No se encontraron resultados",
        "sEmptyTable":     "Ningún dato disponible en esta tabla",
        "sInfo":           "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
        "sInfoEmpty":      "Mostrando registros del 0 al 0 de un total de 0 registros",
        "sInfoFiltered":   "(filtrado de un total de _MAX_ registros)",
        "sInfoPostFix":    "",
        "sSearch":         "Buscar:",
        "sUrl":            "",
        "sInfoThousands":  ",",
        "sLoadingRecords": "Cargando...",
        "oPaginate": {
            "sFirst":    "Primero",
            "sLast":     "Último",
            "sNext":     "Siguiente",
            "sPrevious": "Anterior"
        },
        "oAria": {
            "sSortAscending":  ": Activar para ordenar la columna de manera ascendente",
            "sSortDescending": ": Activar para ordenar la columna de manera descendente"
        }
        },
        columnDefs: [
            { targets: [0, 4, 7, 9,], visible: false }
        ]
    });
}

async function editInformacion(Id) {
    await ConsultarTipoDocumentoFormulario();
    await ConsultarPaisFormulario();
    await ConsultarResidenciaFormulario();

    const IdConsultar = Id;

    if (!IdConsultar) {
        Swal.fire({
            title: 'Error',
            text: 'Error Interno por favor Intenta Nuevamente',
            icon: 'warning',
        });
    } else {
        try {
            const res = await fetch("http://localhost:4000/api/ConsultaDataUserEditarMisDatos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ID: IdConsultar,
                })
            });

            if (res.ok) {
                const resJson = await res.json();

                if (resJson.status === 'Success') {
                    const userInfo = resJson.user;
                    
                    let fechaOriginal = userInfo[0].fecha_nacimiento;
                    fechaOriginal = moment(fechaOriginal).format('YYYY-MM-DD');
                    document.getElementById('Id_Usuario').value = userInfo[0].id_usuario;
                    document.getElementById('AppelidosMisDatos').value = userInfo[0].Apellidos;
                    document.getElementById('EdadMisDatos').value = userInfo[0].Edad;
                    document.getElementById('NombreMisDatos').value = userInfo[0].Nombre;
                    document.getElementById('NumeroDocumentMisDatos').value = userInfo[0].cedula;
                    document.getElementById('CorreoMisDatos').value = userInfo[0].correo;
                    document.getElementById('FechaNacimientoMisDatos').value = fechaOriginal;
                    document.getElementById('PaisMisDatos').value = userInfo[0].id_pais;
                    document.getElementById('residenciaMisDatos').value = userInfo[0].id_recidencia;
                    document.getElementById('TipoDocumentoMisDatos').value = userInfo[0].id_tipoDocumento;
                    document.getElementById('TelefonoMisDatos').value = userInfo[0].telefono;
                } else {
                    Swal.fire({
                        title: 'Error',
                        text: 'Datos no encontrados',
                        icon: 'error',
                    });
                }
            } else {
                Swal.fire({
                    title: 'Error',
                    text: 'Error en la solicitud al servidor',
                    icon: 'error',
                });
            }
        } catch (error) {
            console.error("Error inesperado:", error);
            Swal.fire({
                title: 'Error',
                text: 'Error inesperado',
                icon: 'error',
            });
        }
    }
}






async function ConsultarTipoDocumentoFormulario() {
    try {
        const res = await fetch("http://localhost:4000/api/TipoDocumentoFormulario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            const TiposDocumentosActualizar =  resJson.data;
            var htmlTipoDocumentoActualizar = "<option >Seleccione...</option>";

            for (let i = 0; i < TiposDocumentosActualizar.length; i++) {
                const NombreDocumento = TiposDocumentosActualizar[i].nombre_tipoDocumento;
                const IdDocumento = TiposDocumentosActualizar[i].id_tipoDocumento;
                htmlTipoDocumentoActualizar += "<option value='" + IdDocumento + "'>" + NombreDocumento + "</option>";
                
            }

            document.getElementById("TipoDocumentoMisDatos").innerHTML = ("beforeend", htmlTipoDocumentoActualizar);

            
        }
    } catch (error) {
        console.error(error);  
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}



async function ConsultarTipoDocumentoFormularioAdmin() {
    try {
        const res = await fetch("http://localhost:4000/api/TipoDocumentoFormulario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            const TiposDocumentosActualizarAdmin =  resJson.data;
            var htmlTipoDocumentoActualizarAdmin = "<option >Seleccione...</option>";

            for (let i = 0; i < TiposDocumentosActualizarAdmin.length; i++) {
                const NombreDocumentoAdmin = TiposDocumentosActualizarAdmin[i].nombre_tipoDocumento;
                const IdDocumentoAdmin = TiposDocumentosActualizarAdmin[i].id_tipoDocumento;
                htmlTipoDocumentoActualizarAdmin += "<option value='" + IdDocumentoAdmin + "'>" + NombreDocumentoAdmin + "</option>";
                
            }

            document.getElementById("TipoDocumentoDatosUsuarios").innerHTML = ("beforeend", htmlTipoDocumentoActualizarAdmin);

            
        }
    } catch (error) {
        console.error(error);  
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}


async function ConsultarPaisFormulario() {
    try {
        const res = await fetch("http://localhost:4000/api/PaisFormulario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            const Paises =  resJson.data;
            var htmlpaises = "<option >Seleccione...</option>";

            for (let i = 0; i < Paises.length; i++) {
                const NombrePais = Paises[i].nombre_pais;
                const IdPais = Paises[i].id_pais;
                htmlpaises += "<option value='" + IdPais + "'>" + NombrePais + "</option>";
            }

            document.getElementById("PaisMisDatos").innerHTML = ("beforeend", htmlpaises);

            
        }
    } catch (error) {
        console.error(error);  
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}


async function ConsultarPaisFormularioAdmin() {
    try {
        const res = await fetch("http://localhost:4000/api/PaisFormulario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            const PaisesAdmin =  resJson.data;
            var htmlpaisesAdmin = "<option >Seleccione...</option>";

            for (let i = 0; i < PaisesAdmin.length; i++) {
                const NombrePaisAdmin = PaisesAdmin[i].nombre_pais;
                const IdPaisAdmin = PaisesAdmin[i].id_pais;
                htmlpaisesAdmin += "<option value='" + IdPaisAdmin + "'>" + NombrePaisAdmin + "</option>";
            }

            document.getElementById("PaisDatosUsuarios").innerHTML = ("beforeend", htmlpaisesAdmin);

            
        }
    } catch (error) {
        console.error(error);  
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}


async function ConsultarResidenciaFormulario() {
    try {
        const res = await fetch("http://localhost:4000/api/ResidenciaFormulario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            console.error(resJson); 
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            const Residencias =  resJson.data;
            var htmlResidencias = "<option >Seleccione...</option>";

            for (let i = 0; i < Residencias.length; i++) {
                const NombreResidencia = Residencias[i].ciudad;
                const IdResidencia = Residencias[i].id_recidencia;
                htmlResidencias += "<option value='" + IdResidencia + "'>" + NombreResidencia + "</option>";
                
            }

            document.getElementById("residenciaMisDatos").innerHTML = ("beforeend", htmlResidencias);

            
        }
    } catch (error) {
        console.error(error);
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}


async function ConsultarResidenciaFormularioAdmin() {
    try {
        const res = await fetch("http://localhost:4000/api/ResidenciaFormulario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            console.error(resJson); 
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            const ResidenciasAdmin =  resJson.data;
            var htmlResidenciasAdmin = "<option >Seleccione...</option>";

            for (let i = 0; i < ResidenciasAdmin.length; i++) {
                const NombreResidenciaAdmin = ResidenciasAdmin[i].ciudad;
                const IdResidenciaAdmin = ResidenciasAdmin[i].id_recidencia;
                htmlResidenciasAdmin += "<option value='" + IdResidenciaAdmin + "'>" + NombreResidenciaAdmin + "</option>";
                
            }

            document.getElementById("residenciaDatosUsuarios").innerHTML = ("beforeend", htmlResidenciasAdmin);

            
        }
    } catch (error) {
        console.error(error);
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}


async function ActualizarDataFormularioMisDatos() {
    const IdUsuario = document.getElementById('Id_Usuario').value;
    const Nombre = document.getElementById('NombreMisDatos').value;
    const Apellidos = document.getElementById('AppelidosMisDatos').value;
    const Edad = document.getElementById('EdadMisDatos').value;
    const Pais = document.getElementById('PaisMisDatos').value;
    const FechaNacimiento = document.getElementById('FechaNacimientoMisDatos').value;
    const Residencia = document.getElementById('residenciaMisDatos').value;
    const TipoDocumento = document.getElementById('TipoDocumentoMisDatos').value;
    const NumeroDocumento = document.getElementById('NumeroDocumentMisDatos').value;
    const Telefono = document.getElementById('TelefonoMisDatos').value;
    const Correo = document.getElementById('CorreoMisDatos').value;

    const inputImagen = document.getElementById('inputImagen');

    

    if (!IdUsuario || !Nombre || !Apellidos || !Edad || !Pais || !FechaNacimiento || !Residencia || !TipoDocumento || !NumeroDocumento || !Telefono || !Correo) {
        Swal.fire({
            title: 'Error',
            text: 'Campos Vacios',
            icon: 'warning',
        });
    } else {
        try {
            const confirmacion = await Swal.fire({
                title: "¿Estás seguro de Actualizar la información?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Sí"
            });


            if (confirmacion.isConfirmed) {
                const res = await fetch("http://localhost:4000/api/ActualizarMisDatosFormulario", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        IdUser: IdUsuario,
                        NombreUser: Nombre,
                        ApellidoUser: Apellidos,
                        EdadUser: Edad,
                        PaisUser: Pais,
                        FechaNacimientoUser: FechaNacimiento,
                        ResidenciaUser: Residencia,
                        TipoDocumentoUser: TipoDocumento,
                        NumerCedulaUser: NumeroDocumento,
                        TelefonoUser: Telefono,
                        CorreoUser: Correo,
                        
                    })
                });

                if (res.ok) {
                    const resJson = await res.json();
                    if (resJson.status === 'Success') {
                        Swal.fire({
                            title: "Muy bien!",
                            text: "Datos actualizados correctamente",
                            icon: "success"
                        });

                        await $('#ModalEditarMisDatos').modal('hide');
                        await EliminarDataTableMiInformacion();
                    } else {
                        Swal.fire({
                            title: 'Error',
                            text: 'Error en la actualizacion',
                            icon: 'error',
                        });
                    }
                } else {
                    Swal.fire({
                        title: 'Error',
                        text: 'Error en la solicitud al servidor',
                        icon: 'error',
                    });
                }
            } else {
                Swal.fire({
                    title: "Cancelado",
                    text: "Tu sesión no se ha cerrado.",
                    icon: "info"
                });
            }

        } catch (error) {
            console.error("Error inesperado:", error);
            Swal.fire({
                title: 'Error',
                text: 'Error inesperado',
                icon: 'error',
            });
        }
    }
}



async function EliminarDatosUsuarioFormulario(Id, esAdmin = false) {
    

    try {
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: esAdmin 
                ? 'Se eliminarán todos los datos de este usuario permanentemente.' 
                : 'Se eliminarán tus datos y se cerrará automáticamente la sesión.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: esAdmin 
                ? 'Sí, eliminar usuario' 
                : 'Sí, eliminar y cerrar sesión'
        });

        if (result.isConfirmed) {
            const res = await fetch("http://localhost:4000/api/EliminarDatosUsuarioFormulario", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    IdUser: Id,
                    esAdmin: esAdmin  // ✅ le avisamos al backend quién elimina
                })
            });

            const resJson = await res.json();

            if (resJson.status === 'Success') {
                await Swal.fire({
                    title: '¡Muy bien!',
                    text: 'Usuario eliminado correctamente',
                    icon: 'success'
                });

                if (!esAdmin) {
                    // ✅ Usuario eliminando su propia cuenta → cerrar sesión
                    document.cookie = 'jwt=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
                    document.location.href = "/";
                } else {
                    // ✅ Admin eliminando un usuario → solo recarga la tabla
                    EliminarDataTableusuarios();
                }

            } else {
                await Swal.fire({
                    title: 'Error',
                    text: 'Error en la eliminación',
                    icon: 'error',
                });
            }
        } else {
            await Swal.fire({
                title: 'Cancelado',
                text: 'No se realizaron cambios.',
                icon: 'info'
            });
        }
    } catch (error) {
        console.error(error);
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}

async function ActualizarFoto(){
    const IdUsuariofoto = document.getElementById('IdUsuarioBanner').innerText;
    const fileInput = document.getElementById('DatoFoto');
    const file = fileInput.files[0];
    // Verificar si se ha seleccionado una imagen y si el ID del usuario está presente
    if (!file || !IdUsuariofoto) {
        Swal.fire({
            title: 'Error',
            text: 'Por favor selecciona una foto.',
            icon: 'warning',
        });
        return;
    }

    try {
        const confirmacion = await Swal.fire({
            title: "¿Estás seguro de actualizar la foto?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Sí"
        });

        if (confirmacion.isConfirmed) {
            const formData = new FormData();
            formData.append('IdUser', IdUsuariofoto);
            formData.append('photo', file);

            const res = await fetch("http://localhost:4000/api/ActualizarFotoUsuario", {
                method: "POST",
                body: formData
            });

            if (res.ok) {
                const resJson = await res.json();
                console.log(resJson);
                if (resJson.status === 'Success') {
                    Swal.fire({
                        title: "Muy bien!",
                        text: "Foto actualizada correctamente",
                        icon: "success"
                    }).then((result) => {
                        if (result.isConfirmed) {
                            // Recargar la página después de que el usuario haya hecho clic en "OK"
                            location.reload();
                        }
                    });
                } else {
                    Swal.fire({
                        title: 'Error',
                        text: 'Error al actualizar la foto',
                        icon: 'error',
                    });
                }
            } else {
                Swal.fire({
                    title: 'Error',
                    text: 'Error en la solicitud al servidor',
                    icon: 'error',
                });
            }
        } else {
            Swal.fire({
                title: "Cancelado",
                text: "La actualización de la foto se ha cancelado.",
                icon: "info"
            });
        }
    } catch (error) {
        console.error("Error inesperado:", error);
        Swal.fire({
            title: 'Error',
            text: 'Error inesperado',
            icon: 'error',
        });
    }
}





async function CrearNuevoUsuario(){

    // Obtener valores del formulario
    const NombreUserNuevo = document.getElementById('NombreUserNuevo').value;
    const ApellidosUserNuevo = document.getElementById('AppelidosUserNuevo').value;
    const EdadUserNuevo = document.getElementById('EdadUserNuevo').value;
    const PaisUserNuevo = Number(document.getElementById('PaisUserNuevo').value);
    const FechaNacimientoUserNuevo = document.getElementById('FechaNacimientoUserNuevo').value;
    const ResidenciaUserNuevo = Number(document.getElementById('residenciaUserNuevo').value);
    const TipoDocumentoUserNuevo = Number(document.getElementById('TipoDocumentoUserNuevo').value);
    const NumeroDocumentoUserNuevo = document.getElementById('NumeroDocumentUserNuevo').value;
    const TelefonoUserNuevo = document.getElementById('TelefonoUserNuevo').value;
    const CorreoUserNuevo = document.getElementById('CorreoUserNuevo').value;
    const ContraseñaGenericaUserNuevo = document.getElementById('contraseñaUserNuevo').value;
    const fechaFormateada = FechaNacimientoUserNuevo.split("T")[0];
    

    // Validación de campos vacíos
    if (
        !NombreUserNuevo || 
        !ApellidosUserNuevo || 
        !EdadUserNuevo || 
        !PaisUserNuevo || 
        !fechaFormateada ||
        !ResidenciaUserNuevo || 
        !TipoDocumentoUserNuevo || 
        !NumeroDocumentoUserNuevo || 
        !TelefonoUserNuevo || 
        !CorreoUserNuevo || 
        !ContraseñaGenericaUserNuevo
    ) {
        Swal.fire({
            title: 'Error',
            text: 'Campos vacíos',
            icon: 'warning',
        });
        return;
    }

    try {

        // Confirmación antes de crear usuario
        const confirmacion = await Swal.fire({
            title: "¿Estás seguro de crear el usuario?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Sí"
        });

        if (!confirmacion.isConfirmed) {
            Swal.fire({
                title: "Cancelado",
                text: "La creación del usuario fue cancelada.",
                icon: "info"
            });
            return;
        }

        // Petición al servidor
        const res = await fetch("http://localhost:4000/api/CrearUsuarioNew", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                NombreUser: NombreUserNuevo,
                ApellidoUser: ApellidosUserNuevo,
                EdadUser: EdadUserNuevo,
                PaisUser: PaisUserNuevo,
                FechaNacimientoUser: fechaFormateada,
                ResidenciaUser: ResidenciaUserNuevo,
                TipoDocumentoUser: TipoDocumentoUserNuevo,
                NumerCedulaUser: NumeroDocumentoUserNuevo,
                TelefonoUser: TelefonoUserNuevo,
                CorreoUser: CorreoUserNuevo,
                PasswordUser: ContraseñaGenericaUserNuevo
            })
        });

        const resJson = await res.json();

        if (res.ok && resJson.status === 'Success') {
            Swal.fire({
                title: "Muy bien!",
                text: "Usuario creado correctamente",
                icon: "success"
            });
        } else {
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Error en la creación',
                icon: 'error',
            });
        }

    } catch (error) {

        console.error("Error inesperado:", error);

        Swal.fire({
            title: 'Error',
            text: 'Error inesperado en el servidor',
            icon: 'error',
        });
    }
}



async function ConsultarTipoDocumentoNuevouser() {
    try {
        const res = await fetch("http://localhost:4000/api/TipoDocumento", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            console.error(resJson);  
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            console.log(resJson.data);
            const TiposDocumentos =  resJson.data;
            var htmlTipoDocumento = "<option >Seleccione...</option>";

            for (let i = 0; i < TiposDocumentos.length; i++) {
                const NombreDocumento = TiposDocumentos[i].nombre_tipoDocumento;
                const IdDocumento = TiposDocumentos[i].id_tipoDocumento;

                console.log(NombreDocumento);
                console.log(IdDocumento);
                htmlTipoDocumento += "<option value='" + IdDocumento + "'>" + NombreDocumento + "</option>";
                
            }

            document.getElementById("TipoDocumentoUserNuevo").innerHTML = ("beforeend", htmlTipoDocumento);

        }
    } catch (error) {
        console.error(error); 
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}

async function ConsultarResidenciaUserNuevo() {
    try {
        const res = await fetch("http://localhost:4000/api/ResidenciaFormulario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            console.error(resJson); 
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            const Residencias =  resJson.data;
            var htmlResidencias = "<option >Seleccione...</option>";

            for (let i = 0; i < Residencias.length; i++) {
                const NombreResidencia = Residencias[i].ciudad;
                const IdResidencia = Residencias[i].id_recidencia;
                htmlResidencias += "<option value='" + IdResidencia + "'>" + NombreResidencia + "</option>";
                console.log(NombreResidencia);
                console.log(IdResidencia);
            }

            document.getElementById("residenciaUserNuevo").innerHTML = ("beforeend", htmlResidencias);

            
        }
    } catch (error) {
        console.error(error);
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}



async function ConsultarPaisUserNuevo() {
    try {
        const res = await fetch("http://localhost:4000/api/PaisFormulario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!res.ok) {
            const resJson = await res.json();
            Swal.fire({
                title: 'Error',
                text: resJson.message || 'Hubo un problema en la solicitud.', 
                icon: 'warning',
            });
        } else {
            const resJson = await res.json();
            const Paises =  resJson.data;
            var htmlpaises = "<option >Seleccione...</option>";

            for (let i = 0; i < Paises.length; i++) {
                const NombrePais = Paises[i].nombre_pais;
                const IdPais = Paises[i].id_pais;
                htmlpaises += "<option value='" + IdPais + "'>" + NombrePais + "</option>";
            }

            document.getElementById("PaisUserNuevo").innerHTML = ("beforeend", htmlpaises);

            
        }
    } catch (error) {
        console.error(error);  
        Swal.fire({
            title: 'Error',
            text: 'Hubo un problema en la solicitud.',
            icon: 'error',
        });
    }
}


/*consultar ususarios */

function EliminarDataTableusuarios() {
    if ($.fn.DataTable.isDataTable('#tablauserios')) {
        $('#tablauserios').DataTable().destroy();
    }
    $('#tablauserios tbody').empty();
    ConsultarDatosUsurios();
}

async function ConsultarDatosUsurios() {

    const res = await fetch("http://localhost:4000/api/ConsultaDatosUsuarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (res.ok) {

        const resJson = await res.json();

        if (resJson.status === 'Success') {

            resJson.users.forEach(usuario => {

                const fechaFormateada = new Date(usuario.fecha_nacimiento)
                .toLocaleDateString('es-ES');

                var html = '<tr>' +

                    '<td>' + usuario.id_usuario + '</td>' +
                    '<td>' + usuario.Nombre + '</td>' +
                    '<td>' + usuario.Apellidos + '</td>' +
                    '<td>' + usuario.Edad + '</td>' +
                    '<td>' + usuario.id_pais + '</td>' +
                    '<td>' + usuario.nombre_pais + '</td>' +
                    '<td>' + fechaFormateada + '</td>' +
                    '<td>' + usuario.id_recidencia + '</td>' +
                    '<td>' + usuario.ciudad + '</td>' +
                    '<td>' + usuario.id_tipoDocumento + '</td>' +
                    '<td>' + usuario.nombre_tipoDocumento + '</td>' +
                    '<td>' + usuario.cedula + '</td>' +
                    '<td>' + usuario.telefono + '</td>' +
                    '<td>' + usuario.correo + '</td>' +

                    '<td><center><i class="fa fa-edit" data-toggle="modal" data-target="#ModalEditarDatosUsuarios" onclick="editInformacionUsuarios(' + usuario.id_usuario + ')" role="button"></i> - ' +
                    '<i class="fa fa-trash" onclick="EliminarDatosUsuarioFormulario(' + usuario.id_usuario  + ', true' + ')" role="button"></i></center></td>' +

                    '</tr>';

                document.getElementById('UsuariosTbody')
                .insertAdjacentHTML('beforeend', html);

            });

        } else {

            Swal.fire({
                title: 'Error',
                text: 'Usuarios no encontrados',
                icon: 'error',
            });

        }

    } else {

        Swal.fire({
            title: 'Error',
            text: 'Error en la solicitud al servidor',
            icon: 'error',
        });

    }

    DatatableUsurios();
}


function DatatableUsurios() {

    $("#tablauserios").DataTable({
        destroy: true,
        responsive:true,
        lengthMenu: [
            [10, 25, 50, -1],
            [10, 25, 50 ,"Todo" ],
        ],
        pageLength: 10,
        language: {
           "sProcessing":     "Procesando...",
        "sLengthMenu":     "Mostrar _MENU_ registros",
        "sZeroRecords":    "No se encontraron resultados",
        "sEmptyTable":     "Ningún dato disponible en esta tabla",
        "sInfo":           "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
        "sInfoEmpty":      "Mostrando registros del 0 al 0 de un total de 0 registros",
        "sInfoFiltered":   "(filtrado de un total de _MAX_ registros)",
        "sInfoPostFix":    "",
        "sSearch":         "Buscar:",
        "sUrl":            "",
        "sInfoThousands":  ",",
        "sLoadingRecords": "Cargando...",
        "oPaginate": {
            "sFirst":    "Primero",
            "sLast":     "Último",
            "sNext":     "Siguiente",
            "sPrevious": "Anterior"
        },
        "oAria": {
            "sSortAscending":  ": Activar para ordenar la columna de manera ascendente",
            "sSortDescending": ": Activar para ordenar la columna de manera descendente"
        }
        },
        columnDefs: [
            { targets: [0, 4, 7, 9,], visible: false }
        ]
    });
}



async function editInformacionUsuarios(Id) {
    await ConsultarTipoDocumentoFormularioAdmin();
    await ConsultarPaisFormularioAdmin();
    await ConsultarResidenciaFormularioAdmin();

    const IdConsultar = Id;

    if (!IdConsultar) {
        Swal.fire({
            title: 'Error',
            text: 'Error Interno por favor Intenta Nuevamente',
            icon: 'warning',
        });
    } else {
        try {
            const res = await fetch("http://localhost:4000/api/ConsultaDataUsuriosEditarDatos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ID: IdConsultar,
                })
            });

            if (res.ok) {
                const resJson = await res.json();

                if (resJson.status === 'Success') {
                    const userInfo = resJson.user;
                    console.log(userInfo);
                    
                    let fechaOriginal = userInfo[0].fecha_nacimiento;
                    fechaOriginal = moment(fechaOriginal).format('YYYY-MM-DD');
                    document.getElementById('Id_Usuarios').value = userInfo[0].id_usuario;
                    document.getElementById('NombreDatosUsuario').value = userInfo[0].Nombre;
                    document.getElementById('AppelidosUsuarios').value = userInfo[0].Apellidos;
                    document.getElementById('EdadDatosUsuarios').value = userInfo[0].Edad;
                    document.getElementById('PaisDatosUsuarios').value = userInfo[0].id_pais;
                    document.getElementById('FechaNacimientoDatosUsuarios').value = fechaOriginal;
                    document.getElementById('residenciaDatosUsuarios').value = userInfo[0].id_recidencia;
                    document.getElementById('TipoDocumentoDatosUsuarios').value = userInfo[0].id_tipoDocumento;
                    document.getElementById('NumeroDocumentDatosUsuarios').value = userInfo[0].cedula;
                    document.getElementById('TelefonoDatosUsuarios').value = userInfo[0].telefono
                    document.getElementById('CorreoDatosUsuarios').value = userInfo[0].correo;
                    //document.getElementById('ContraseñaUsuarios').value = userInfo[0].password;
                    document.getElementById('ContraseñaUsuarios').value = '';
                    document.getElementById('ContraseñaUsuarios').placeholder = 'Escribe nueva contraseña';
                    
                    
                    
                    
                } else {
                    Swal.fire({
                        title: 'Error',
                        text: 'Datos no encontrados',
                        icon: 'error',
                    });
                }
            } else {
                Swal.fire({
                    title: 'Error',
                    text: 'Error en la solicitud al servidor',
                    icon: 'error',
                });
            }
        } catch (error) {
            console.error("Error inesperado:", error);
            Swal.fire({
                title: 'Error',
                text: 'Error inesperado',
                icon: 'error',
            });
        }
    }
}


async function ActualizarDataUsuarioAdmin() {
    const IdUsuarioAdmin = document.getElementById('Id_Usuarios').value;
    const NombreAdmin = document.getElementById('NombreDatosUsuario').value;
    const ApellidosAdmin = document.getElementById('AppelidosUsuarios').value;
    const EdadAdmin = document.getElementById('EdadDatosUsuarios').value;
    const PaisAdmin = document.getElementById('PaisDatosUsuarios').value;
    const FechaNacimientoAdmin = document.getElementById('FechaNacimientoDatosUsuarios').value;
    const ResidenciaAdmin = document.getElementById('residenciaDatosUsuarios').value;
    const TipoDocumentoAdmin = document.getElementById('TipoDocumentoDatosUsuarios').value;
    const NumeroDocumentoAdmin = document.getElementById('NumeroDocumentDatosUsuarios').value;
    const TelefonoAdmin = document.getElementById('TelefonoDatosUsuarios').value;
    const CorreoAdmin = document.getElementById('CorreoDatosUsuarios').value;
    const ContraseñaNuevaAdmin = document.getElementById('ContraseñaUsuarios').value;  

    if (!IdUsuarioAdmin || !NombreAdmin || !ApellidosAdmin || !EdadAdmin || !PaisAdmin || !FechaNacimientoAdmin || !ResidenciaAdmin || !TipoDocumentoAdmin || !NumeroDocumentoAdmin || !TelefonoAdmin || !CorreoAdmin) {
        Swal.fire({
            title: 'Error',
            text: 'Campos Vacios',
            icon: 'warning',
        });
    } else {
        try {
            const confirmacion = await Swal.fire({
                title: "¿Estás seguro de Actualizar la información?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Sí"
            });


            if (confirmacion.isConfirmed) {
                const res = await fetch("http://localhost:4000/api/ActualizarDatosUsuarios", {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        IdUsuarios: IdUsuarioAdmin,
                        NombreUsuarios: NombreAdmin,
                        ApellidoUsuarios: ApellidosAdmin,
                        EdadUsuarios: EdadAdmin,
                        PaisUsuarios: PaisAdmin,
                        FechaNacimientoUsuarios: FechaNacimientoAdmin,
                        ResidenciaUsuarios: ResidenciaAdmin,
                        TipoDocumentoUsuarios: TipoDocumentoAdmin,
                        NumerCedulaUsuarios: NumeroDocumentoAdmin,
                        TelefonoUsuarios: TelefonoAdmin,
                        CorreoUsuarios: CorreoAdmin,
                        ContraseñaNuevaUsuarios:ContraseñaNuevaAdmin,
                        
                    })
                });

                if (res.ok) {
                    const resJson = await res.json();
                    if (resJson.status === 'Success') {
                        Swal.fire({
                            title: "Muy bien!",
                            text: "Datos actualizados correctamente",
                            icon: "success"
                        });

                        await $('#ModalEditarDatosUsuarios').modal('hide');
                        await EliminarDataTableusuarios();
                    } else {
                        Swal.fire({
                            title: 'Error',
                            text: 'Error en la actualizacion',
                            icon: 'error',
                        });
                    }
                } else {
                    Swal.fire({
                        title: 'Error',
                        text: 'Error en la solicitud al servidor',
                        icon: 'error',
                    });
                }
            } else {
                Swal.fire({
                    title: "Cancelado",
                    text: "Tu sesión no se ha cerrado.",
                    icon: "info"
                });
            }

        } catch (error) {
            console.error("Error inesperado:", error);
            Swal.fire({
                title: 'Error',
                text: 'Error inesperado',
                icon: 'error',
            });
        }
    }
}





////////////////////////////////////////////////

// ── PRODUCTOS ──────────────────────────────────────

function MostrarProductos() {
    $('#DivCrearUsuario').hide();
    $('#DivConsultarUsuarios').hide();
    $('#DivConsultarUsuarioGeneral').hide();
    $('#DivProductos').show();
    $('#DivGestionProductos').hide();
    CargarProductos();
}

async function CargarProductos() {
    try {
        const res = await fetch("http://localhost:4000/api/ConsultarProductos", {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const resJson = await res.json();
        if (resJson.status === 'Success') {
            RenderizarProductos(resJson.productos);
        }
    } catch (error) {
        console.error(error);
    }
}

function RenderizarProductos(productos) {
    const grid = document.getElementById('gridProductos');
    grid.innerHTML = '';
    productos.forEach(p => {
        const agotado = p.stock === 0;
        grid.innerHTML += `
        <div style="border:1px solid #dee2e6; border-radius:12px; overflow:hidden; background:#fff;">
            <div style="background:#f8f9fa; height:120px; display:flex; align-items:center; 
                        justify-content:center; font-size:13px; color:#6c757d; padding:12px; text-align:center;">
                ${p.nombre_producto}
            </div>
            <div style="padding:14px;">
                <p style="font-size:12px; color:#6c757d; margin-bottom:8px; min-height:36px;">
                    ${p.descripcion || ''}
                </p>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <strong style="color:#28a745; font-size:15px;">
                        $${Number(p.precio).toLocaleString('es-CO')}
                    </strong>
                    <span style="font-size:11px; padding:3px 8px; border-radius:20px;
                                 background:${agotado ? '#f8d7da' : '#d4edda'};
                                 color:${agotado ? '#721c24' : '#155724'};">
                        ${agotado ? 'Agotado' : 'Stock: ' + p.stock}
                    </span>
                </div>
                <button class="btn btn-sm btn-success w-100" 
                        onclick="AgregarAlCarrito(${p.id_producto}, '${p.nombre_producto}', ${p.precio})"
                        ${agotado ? 'disabled' : ''}>
                    ${agotado ? 'Sin stock' : '+ Agregar al carrito'}
                </button>
            </div>
        </div>`;
    });
}

// CARRITO

let carritoLocal = [];

async function AgregarAlCarrito(idProducto, nombre, precio) {
    const idUsuario = document.getElementById('IdUsuarioBanner').innerText;
    try {
        const res = await fetch("http://localhost:4000/api/AgregarAlCarrito", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_usuario: idUsuario, id_producto: idProducto, cantidad: 1 })
        });
        const resJson = await res.json();
        if (resJson.status === 'Success') {
            // Agregar localmente para mostrar en panel
            const existe = carritoLocal.find(c => c.id_producto === idProducto);
            if (existe) { existe.cantidad++; }
            else { carritoLocal.push({ id_carrito: resJson.id_carrito, id_producto: idProducto, nombre, precio, cantidad: 1 }); }
            ActualizarBadgeCarrito();
            Swal.fire({ toast: true, position: 'top-end', icon: 'success', title: 'Agregado al carrito', showConfirmButton: false, timer: 1500 });
        }
    } catch (error) { console.error(error); }
}

async function CargarCarrito() {
    const idUsuario = document.getElementById('IdUsuarioBanner').innerText;
    try {
        const res = await fetch(`http://localhost:4000/api/ConsultarCarrito?id_usuario=${idUsuario}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const resJson = await res.json();
        if (resJson.status === 'Success') {
            carritoLocal = resJson.carrito;
            ActualizarBadgeCarrito();
        }
    } catch (error) { console.error(error); }
}

async function QuitarDelCarrito(idCarrito, idProducto) {
    try {
        const res = await fetch("http://localhost:4000/api/EliminarDelCarrito", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_carrito: idCarrito })
        });
        const resJson = await res.json();
        if (resJson.status === 'Success') {
            carritoLocal = carritoLocal.filter(c => c.id_carrito !== idCarrito);
            ActualizarBadgeCarrito();
            RenderizarCarrito();
        }
    } catch (error) { console.error(error); }
}

function RenderizarCarrito() {
    const el = document.getElementById('items-carrito');
    if (carritoLocal.length === 0) {
        el.innerHTML = '<div style="text-align:center; padding:40px; color:#6c757d;">Tu carrito está vacío</div>';
        document.getElementById('total-carrito').innerText = '$0';
        return;
    }
    let total = 0;
    el.innerHTML = carritoLocal.map(c => {
        const subtotal = c.precio * c.cantidad;
        total += subtotal;
        return `
        <div style="display:flex; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid #f0f0f0;">
            <div style="flex:1;">
                <div style="font-size:13px; font-weight:600;">${c.nombre_producto || c.nombre}</div>
                <div style="font-size:12px; color:#6c757d;">$${Number(c.precio).toLocaleString('es-CO')} × ${c.cantidad}</div>
            </div>
            <strong style="font-size:13px;">$${subtotal.toLocaleString('es-CO')}</strong>
            <button onclick="QuitarDelCarrito(${c.id_carrito}, ${c.id_producto})" 
                    style="background:none; border:none; color:#dc3545; cursor:pointer; font-size:16px;">✕</button>
        </div>`;
    }).join('');
    document.getElementById('total-carrito').innerText = '$' + total.toLocaleString('es-CO');
}

function ActualizarBadgeCarrito() {
    const total = carritoLocal.reduce((s, c) => s + c.cantidad, 0);
    document.getElementById('badge-carrito').innerText = total;
}

function abrirCarrito() {
    CargarCarrito().then(() => {
        RenderizarCarrito();
        document.getElementById('panel-carrito').style.transform = 'translateX(0)';
        document.getElementById('overlay-carrito').style.display = 'block';
    });
}

function cerrarCarrito() {
    document.getElementById('panel-carrito').style.transform = 'translateX(100%)';
    document.getElementById('overlay-carrito').style.display = 'none';
}

function confirmarCarrito() {
    if (carritoLocal.length === 0) {
        Swal.fire({ title: 'Carrito vacío', text: 'Agrega productos primero', icon: 'warning' });
        return;
    }
    Swal.fire({ title: '¡Selección confirmada!', text: 'Tus productos han sido guardados', icon: 'success' });
    cerrarCarrito();
}




// ── GESTIÓN PRODUCTOS ADMIN ────────────────────────

let todosLosProductos = [];
let mapaProductos = {};

function MostrarGestionProductos() {
    $('#DivCrearUsuario').hide();
    $('#DivConsultarUsuarios').hide();
    $('#DivConsultarUsuarioGeneral').hide();
    $('#DivProductos').hide();
    $('#DivGestionProductos').show();
    CargarGestionProductos();
}

async function CargarGestionProductos() {
    try {
        const res = await fetch("http://localhost:4000/api/ConsultarProductos", {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });
        const resJson = await res.json();
        if (resJson.status === 'Success') {
            todosLosProductos = resJson.productos;
            RenderizarGestionProductos(todosLosProductos);
        }
    } catch (error) {
        console.error(error);
    }
}

function FiltrarProductos(query) {
    const texto = query.toLowerCase().trim();
    if (!texto) {
        RenderizarGestionProductos(todosLosProductos);
        return;
    }
    const filtrados = todosLosProductos.filter(p =>
        p.nombre_producto.toLowerCase().includes(texto) ||
        (p.descripcion && p.descripcion.toLowerCase().includes(texto))
    );
    RenderizarGestionProductos(filtrados);
}

function RenderizarGestionProductos(productos) {
    const grid = document.getElementById('gridGestionProductos');
    grid.innerHTML = '';

    // ✅ Guarda mapa para evitar pasar texto en onclick
    mapaProductos = {};
    productos.forEach(p => { mapaProductos[p.id_producto] = p; });

    if (productos.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding:40px; color:#6c757d;">
                <i class="fas fa-box-open" style="font-size:40px; margin-bottom:12px; display:block;"></i>
                <p style="font-size:15px; margin:0;">No se encontraron productos.</p>
            </div>`;
        return;
    }

    productos.forEach(p => {
        const agotado  = p.stock === 0;
        const inactivo = p.estado === 0;

        grid.innerHTML += `
            <div style="border:1px solid #dee2e6; border-radius:12px; overflow:hidden;
                        background:#fff; opacity:${inactivo ? '0.6' : '1'};
                        display:flex; flex-direction:column;">

                <div style="background:#f8f9fa; padding:14px;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                        <strong style="font-size:14px; line-height:1.3;">${p.nombre_producto}</strong>
                        <span style="font-size:10px; padding:2px 8px; border-radius:20px; white-space:nowrap;
                                     background:${inactivo ? '#f8d7da' : '#d4edda'};
                                     color:${inactivo ? '#721c24' : '#155724'};">
                            ${inactivo ? 'Inactivo' : 'Activo'}
                        </span>
                    </div>
                    <p style="font-size:12px; color:#6c757d; margin:8px 0 0; min-height:36px; line-height:1.5;">
                        ${p.descripcion || 'Sin descripción'}
                    </p>
                </div>

                <div style="padding:12px 14px 14px; margin-top:auto;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                        <strong style="color:#28a745; font-size:15px;">
                            $${Number(p.precio).toLocaleString('es-CO')}
                        </strong>
                        <span style="font-size:12px; color:${agotado ? '#dc3545' : '#6c757d'};">
                            Stock: ${p.stock}
                        </span>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <!-- ✅ Solo pasa el id, los datos se leen del mapa -->
                        <button class="btn btn-sm btn-outline-primary" style="flex:1;"
                                onclick="AbrirModalEditarProducto(${p.id_producto})">
                            <i class="fas fa-edit"></i> Editar
                        </button>
                        <button class="btn btn-sm btn-outline-danger"
                                onclick="EliminarProducto(${p.id_producto})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>`;
    });
}

function AbrirModalEditarProducto(id) {
    const p = mapaProductos[id]; // ✅ lee del mapa sin problemas de caracteres especiales
    if (!p) return;

    document.getElementById('IdProductoEditar').value         = p.id_producto;
    document.getElementById('NombreProductoEditar').value     = p.nombre_producto;
    document.getElementById('DescripcionProductoEditar').value = p.descripcion || '';
    document.getElementById('PrecioProductoEditar').value     = p.precio;
    document.getElementById('StockProductoEditar').value      = p.stock;
    document.getElementById('EstadoProductoEditar').value     = p.estado;

    $('#ModalEditarProducto').modal('show');
}

async function CrearProducto() {
    const nombre      = document.getElementById('NombreProductoNuevo').value.trim();
    const descripcion = document.getElementById('DescripcionProductoNuevo').value.trim();
    const precio      = document.getElementById('PrecioProductoNuevo').value;
    const stock       = document.getElementById('StockProductoNuevo').value;

    if (!nombre || !precio || !stock) {
        Swal.fire({ title: 'Error', text: 'Nombre, precio y stock son obligatorios', icon: 'warning' });
        return;
    }

    try {
        const res = await fetch("http://localhost:4000/api/CrearProducto", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre_producto: nombre, descripcion, precio, stock })
        });
        const resJson = await res.json();
        if (resJson.status === 'Success') {
            await Swal.fire({ title: '¡Muy bien!', text: 'Producto creado correctamente', icon: 'success' });
            $('#ModalCrearProducto').modal('hide');
            document.getElementById('NombreProductoNuevo').value    = '';
            document.getElementById('DescripcionProductoNuevo').value = '';
            document.getElementById('PrecioProductoNuevo').value    = '';
            document.getElementById('StockProductoNuevo').value     = '';
            document.getElementById('buscadorProductos').value      = ''; // ✅ limpia buscador
            CargarGestionProductos();
        } else {
            Swal.fire({ title: 'Error', text: resJson.message, icon: 'error' });
        }
    } catch (error) {
        console.error(error);
    }
}

async function ActualizarProducto() {
    const id          = document.getElementById('IdProductoEditar').value;
    const nombre      = document.getElementById('NombreProductoEditar').value.trim();
    const descripcion = document.getElementById('DescripcionProductoEditar').value.trim();
    const precio      = document.getElementById('PrecioProductoEditar').value;
    const stock       = document.getElementById('StockProductoEditar').value;
    const estado      = document.getElementById('EstadoProductoEditar').value;

    if (!nombre || !precio || !stock) {
        Swal.fire({ title: 'Error', text: 'Nombre, precio y stock son obligatorios', icon: 'warning' });
        return;
    }

    try {
        const res = await fetch("http://localhost:4000/api/ActualizarProducto", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_producto: id, nombre_producto: nombre, descripcion, precio, stock, estado })
        });
        const resJson = await res.json();
        if (resJson.status === 'Success') {
            await Swal.fire({ title: '¡Muy bien!', text: 'Producto actualizado correctamente', icon: 'success' });
            $('#ModalEditarProducto').modal('hide');
            document.getElementById('buscadorProductos').value = ''; // ✅ limpia buscador
            CargarGestionProductos();
        } else {
            Swal.fire({ title: 'Error', text: resJson.message, icon: 'error' });
        }
    } catch (error) {
        console.error(error);
    }
}

async function EliminarProducto(idProducto) {
    const result = await Swal.fire({
        title: '¿Estás seguro?',
        text: 'Se eliminará este producto permanentemente.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, eliminar'
    });

    if (result.isConfirmed) {
        try {
            const res = await fetch("http://localhost:4000/api/EliminarProducto", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id_producto: idProducto })
            });
            const resJson = await res.json();
            if (resJson.status === 'Success') {
                await Swal.fire({ title: '¡Eliminado!', text: 'Producto eliminado correctamente', icon: 'success' });
                document.getElementById('buscadorProductos').value = ''; // ✅ limpia buscador
                CargarGestionProductos();
            } else {
                Swal.fire({ title: 'Error', text: resJson.message, icon: 'error' });
            }
        } catch (error) {
            console.error(error);
        }
    }
}