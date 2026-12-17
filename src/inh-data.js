// Material original de estudio. Bases INH, Resolución Exenta N° 281, págs. 4–9.
// Los ejercicios son didácticos: no reproducen una prueba oficial ni conectan con SIGFE.
export const sourceLinks={
  bases:['INH · Sitio institucional (consultar bases Res. Ex. 281)','https://www.inh.cl/'],
  cgr:['CGR · Resolución 16/2015, normativa contable de la Nación','https://www.bcn.cl/leychile/navegar?idNorma=1075059'],
  dl1263:['DL 1.263 · Administración financiera del Estado','https://www.bcn.cl/leychile/navegar?idNorma=6536'],
  dipres:['DIPRES · Presupuesto e instrucciones 2026','https://www.dipres.gob.cl/597/w3-multipropertyvalues-15199-37782.html'],
  sigfe:['DIPRES · SIGFE 2.0 y sus componentes','https://dipres.gob.cl/590/w3-propertyvalue-19769.html'],
  devengo:['DIPRES · Material de devengos SIGFE 2.0','https://dipres.gob.cl/590/w3-propertyvalue-36571.html'],
  compras:['ChileCompra · Ley 19.886 y reglamento vigente','https://www.chilecompra.cl/normativa/'],
  rcv:['SII · Registro de Compras y Ventas','https://www.sii.cl/preguntas_frecuentes/factura_electronica/001_003_6971.htm'],
  iva:['SII · Tasa de IVA','https://www.sii.cl/preguntas_frecuentes/impuestos_mensuales/001_130_0572.htm'],
  bienes:['DL 1.939 · Bienes del Estado, art. 24','https://www.bcn.cl/leychile/navegar?idNorma=6778'],
  ds577:['DS 577 · Bienes muebles fiscales','https://www.bcn.cl/leychile/navegar?idNorma=138056'],
  modernizacion:['Ley 19.553 · Asignación de modernización','https://www.bcn.cl/leychile/navegar?idNorma=93381'],
  personal:['Ley 19.882 · Políticas de personal','https://www.bcn.cl/leychile/navegar?idNorma=211480'],
  estatuto:['DFL 29 · Estatuto Administrativo','https://www.bcn.cl/leychile/navegar?idNorma=236392'],
  transparencia:['Ley 20.285 · Acceso a información pública','https://www.bcn.cl/leychile/navegar?idNorma=276363'],
  cgrPortal:['CGR · Consulta normativa e instrucciones','https://www.contraloria.cl/'],
  tgr:['Tesorería General de la República','https://www.tgr.cl/']
};

export const inhTopics=[
{id:'conta',title:'Contabilidad gubernamental y NICSP',summary:'Devengo, reconocimiento, asientos, análisis de cuentas y cierres.',source:['cgr','dl1263','cgrPortal'],lesson:[
'El objetivo de la contabilidad del sector público es producir información confiable sobre recursos, obligaciones, resultados y situación financiera para rendición de cuentas y decisiones.',
'En base devengada, los efectos económicos se reconocen en el período al que corresponden; el pago o cobro es un hecho distinto. Verifica la documentación, la recepción y los criterios aplicables.',
'Asiento conceptual de un servicio recibido pendiente de pago: débito a gasto y crédito a cuenta por pagar. Al pagar: débito a cuenta por pagar y crédito a banco. No se vuelve a reconocer el gasto.',
'Conciliación de auxiliares con mayor, revisión de saldos, corte, ajustes respaldados, depreciación y control de comprobantes son parte del cierre. El catálogo institucional determina las cuentas exactas.',
'Las bases citan Oficio CGR 60.820/2005 y Oficio 80.008/2012 sobre bienes de uso. Estúdialos como referencias de las bases, contrastando su alcance y vigencia con la normativa NICSP-CGR actual y sus modificaciones; no asumas que son la única normativa vigente.'
],case:['Cierre de diciembre: servicio recibido por $900.000, factura y respaldo conformes, pago en enero. Explica período de reconocimiento, asiento conceptual y efecto del pago.','Diciembre: reconocer el gasto y la obligación según el devengo y reglas de cierre aplicables. Enero: cancelar la obligación contra banco. No duplicar el gasto; mantener expediente y conciliar saldos.']},
{id:'presupuesto',title:'Presupuesto público y DIPRES',summary:'DL 1.263, Ley de Presupuestos, glosas, ejecución y programa de caja.',source:['dl1263','dipres'],lesson:[
'El DL 1.263 establece el marco de administración financiera estatal. La Ley de Presupuestos autoriza recursos y sus glosas fijan condiciones específicas; revisa el ejercicio vigente y las instrucciones DIPRES.',
'El presupuesto inicial puede cambiar mediante modificaciones autorizadas. Controla la disponibilidad antes de comprometer recursos y compara ejecución con presupuesto vigente.',
'Indicador simple: gasto devengado ÷ presupuesto vigente × 100. Distingue compromiso, devengo y pago; el avance de caja no equivale necesariamente a ejecución devengada.',
'La formulación anual estima necesidades, ingresos y gastos con respaldo, prioridades y calendario; las proyecciones y glosas requieren seguimiento. Un programa de caja anticipa cobros, pagos y necesidades de liquidez.'
],case:['Presupuesto vigente $120 millones; compromisos $95 millones; devengado $78 millones; pagado $72 millones. Calcula avance devengado y saldo presupuestario no comprometido, e interpreta.','65% devengado (78/120), 25 millones no comprometidos (120−95) bajo las hipótesis del caso. Pagos 60% del presupuesto; revisar compromisos aún no devengados y proyección de caja.']},
{id:'sigfe',title:'SIGFE 2.0 y registro de operaciones',summary:'Requerimiento, compromiso, devengo, contabilidad, tesorería y reportabilidad.',source:['sigfe','devengo','dipres'],lesson:[
'SIGFE 2.0 apoya el registro de ejecución presupuestaria, contabilidad y tesorería del Gobierno Central. Sus componentes transaccional, de gestión/agregación y configuración cumplen roles diferentes.',
'Flujo didáctico habitual de adquisición: requerimiento y disponibilidad, compromiso autorizado, recepción y devengo, pago por tesorería, revisión y conciliación. Los pasos y permisos exactos dependen de la operación.',
'Comprueba imputación, documento, monto, fecha de registro y ejercicio; evita duplicar devengos por facturas ingresadas desde otro sistema. Corrige mediante los procedimientos autorizados y deja rastro.',
'Usa reportes de SIGFE para revisar auxiliares, saldo de cuentas, ejecución y cartera; contrasta los respaldos y el período antes de entregar información.'
],case:['Simulación SIGFE: requerimiento autorizado de $1.200.000, compra comprometida, recepción conforme y factura. Describe la secuencia hasta el pago.','Verificar disponibilidad e imputación; registrar o validar compromiso; verificar recepción y DTE sin duplicación; reconocer devengo; tramitar pago autorizado; conciliar contabilidad, presupuesto y tesorería. No es una réplica de la interfaz real.']},
{id:'tesoreria',title:'Tesorería y conciliación bancaria',summary:'Cheques, transferencias, proveedores, viáticos, conciliaciones y caja.',source:['sigfe','cgr','tgr'],lesson:[
'Antes de pagar, verifica obligación válida, beneficiario, cuenta bancaria autorizada, recepción, documentación y aprobación. Separa preparación, autorización y ejecución del pago.',
'Conciliación: parte del saldo cartola y del saldo libro; identifica depósitos en tránsito, cheques pendientes, cargos bancarios, transferencias y errores. Ajusta solo el libro por partidas que realmente deban registrarse.',
'No pagues dos veces una factura; verifica RUT, folio, monto, estado y registro de pagos. Mantén evidencia de transferencia o cheque y controles de vencimiento.',
'Para viáticos, servicios básicos y honorarios, contrasta autorización, cálculo y respaldo; regulariza diferencias y reporta al responsable según procedimiento.'
],case:['Cartola $5.000.000, depósito en tránsito $300.000 y cheque pendiente $200.000. Libro $5.150.000 con comisión no contabilizada de $50.000. Reconcilia.','Cartola ajustada 5.000.000+300.000−200.000 = 5.100.000. Libro ajustado 5.150.000−50.000 = 5.100.000. Registrar la comisión con respaldo, no volver a contabilizar cheque y depósito.']},
{id:'tributos',title:'DTE, SII e IVA',summary:'Facturas de compra/venta, guías, notas, boletas de honorarios y RCV.',source:['rcv','iva'],lesson:[
'El Registro de Compras y Ventas (RCV) del SII se nutre de DTE recibidos por el Servicio. Contrasta folio, RUT, fecha, neto, IVA, total y tratamiento tributario con los registros internos.',
'Para ejercicios con operaciones afectas a tasa general: IVA = neto × 19%; total = neto + IVA. Si el total incluye IVA: neto = total ÷ 1,19. No supongas crédito fiscal recuperable para toda compra pública.',
'Nota de crédito puede disminuir/corregir un documento; nota de débito puede aumentar/corregir según corresponda. Vincula el documento de referencia. Guía de despacho documenta traslado, no sustituye siempre la factura.',
'Para honorarios, verifica boleta, prestación, retención aplicable según año y obligación de enterarla; concilia registros de retenciones. Los ejercicios especifican la tasa si necesitan un cálculo.'
],case:['Factura afecta por $238.000 total. Se recibe nota de crédito de $59.500 total por devolución. ¿Cuál es el saldo y sus componentes?','Saldo $178.500; neto $150.000, IVA $28.500 (19% del neto). Verificar la vinculación de la nota de crédito, registros originales y RCV.']},
{id:'compras',title:'Compras públicas y rendición de cuentas',summary:'Ley 19.886, reglamento, respaldo documental y control de recursos.',source:['compras','cgrPortal','estatuto'],lesson:[
'La Ley 19.886 fue modernizada por Ley 21.634; consulta el reglamento aprobado por DS 661/2024 y sus modificaciones. Estudia procedimientos, causales, publicidad, igualdad, control y conflictos de interés.',
'No confundas la orden de compra con recepción conforme; la autorización del gasto, la adquisición, recepción y pago deben ser trazables.',
'Rendición: comprueba finalidad autorizada, pertinencia, integridad, fechas, autenticidad de documentos, montos, duplicidad y saldo por rendir. Observa diferencias y exige subsanación, sin inventar respaldos.',
'Evita el fraccionamiento para eludir un procedimiento y no selecciones proveedores por relaciones personales. Documenta y escala conflictos de interés según las reglas institucionales.'
],case:['Se presenta una rendición de $500.000: $420.000 respaldados, $50.000 sin comprobante y $30.000 de saldo no utilizado. ¿Qué harías?','Validar los $420.000 si son pertinentes y conformes; observar $50.000 y pedir subsanación conforme al proceso; gestionar reintegro o regularización de $30.000. Registrar el seguimiento.']},
{id:'inventario',title:'Activo fijo, bodega y bienes fiscales',summary:'DL 1.939 art. 24, DS 577, NICSP, conciliación, altas y bajas.',source:['bienes','ds577','cgr','cgrPortal'],lesson:[
'El DL 1.939 y el DS 577 forman parte del marco de bienes fiscales citado en las bases. Consulta su texto actualizado y los procedimientos institucionales de adquisición, registro, administración y disposición.',
'Registra altas con documentación de adquisición y recepción, identificación, costo aplicable, responsable, ubicación y fecha relevante. Compara el auxiliar de bienes con mayor contable y constatación física.',
'La clasificación como bien de uso según NICSP-CGR depende de criterios de reconocimiento y uso, no solo del nombre o precio. Contrasta con instrucciones vigentes de CGR, incluyendo las referencias históricas de las bases.',
'Depreciación lineal didáctica: (costo − valor residual) ÷ vida útil. Bajas y traslados requieren expediente, autorización y actualización de inventario y contabilidad; no elimines registros sin respaldo.'
],case:['Activo de $1.200.000, valor residual de $200.000 y vida útil 5 años. Depreciación lineal anual y valor libro al segundo año, sin deterioros.','Depreciación anual $200.000; acumulada dos años $400.000; valor libro $800.000. En la práctica verificar normas, inicio de depreciación y vida útil aplicable.']},
{id:'remuneraciones',title:'Remuneraciones públicas y retenciones',summary:'Nóminas, imposiciones, honorarios, modernización y coordinación con UGDP.',source:['modernizacion','personal','estatuto'],lesson:[
'Valida novedades de personal autorizadas, período, haberes, descuentos y retenciones; reconcilia la liquidación, contabilidad, pago al funcionario y obligaciones con terceros.',
'Bruto menos descuentos = líquido a pagar. No confundir montos imponibles, tributables y haberes totales. Las tasas y topes dependen del período y situación del trabajador.',
'La Ley 19.553 regula la asignación de modernización y la Ley 19.882 trata políticas de personal. Estudia componentes, elegibilidad, metas y fechas según texto vigente y las bases: no presupuestes un bono como universal.',
'Las bases indican pagos trimestrales de modernización sujetos a condiciones, y señalan una regla específica del componente colectivo tras cumplir un año calendario completo. Verifica el caso real con UGDP.'
],case:['En una nómina didáctica: haberes de $1.300.000; previsión y salud $210.000; retención de impuesto $25.000. Calcula pago líquido y qué validar antes de pagarlo.','Líquido $1.065.000. Verificar origen de las novedades, haberes y descuentos autorizados, obligaciones con terceros, total de nómina, cuenta de pago y registros de tesorería.']},
{id:'reportes',title:'Reportes, Excel y control financiero',summary:'Balance, resultados, glosas, cartera, indicadores y herramientas de oficina.',source:['sigfe','dipres','cgr'],lesson:[
'Balance de comprobación: revisa igualdad de débitos y créditos y la razonabilidad de saldos; que cuadre no prueba ausencia de errores. Los estados financieros y presupuestarios tienen finalidades distintas.',
'Estado de resultados compara ingresos y gastos del período; situación financiera muestra activos, pasivos y patrimonio. Reportes de ejecución comparan presupuesto y ejecución por clasificación.',
'Excel: SUMA, SUMAR.SI.CONJUNTO, CONTAR.SI, BUSCARX (o alternativa), tablas dinámicas, filtros y formato de fechas ayudan a cruzar auxiliares y detectar diferencias. Documenta fuentes y fórmulas.',
'DIPRES recibe antecedentes presupuestarios; CGR dicta normas y controla; TGR gestiona funciones de tesorería; SII se ocupa de impuestos y DTE. Entrega reportes oportunos, conciliados y revisados por jefatura.'
],case:['Mayor de proveedores $2.400.000 y auxiliar $2.650.000. Prepara una revisión y un reporte para jefatura.','Diferencia $250.000. Comparar por folio/RUT/fecha, revisar corte, faltantes y duplicados; identificar causas, evidencia, impacto y ajuste propuesto con aprobación. No forzar diferencias.']},
{id:'admin',title:'Estatuto, transparencia y probidad',summary:'Servicio público, Ley 20.285, documentos administrativos y deberes.',source:['estatuto','transparencia','compras','personal'],lesson:[
'Revisa Estatuto Administrativo y requisitos del cargo, deberes funcionarios e incompatibilidades. La probidad exige actuar con imparcialidad y cuidar los recursos públicos.',
'La Ley 20.285 establece transparencia activa y acceso a información pública con excepciones legales. No publiques indiscriminadamente datos personales o información reservada; canaliza y revisa la solicitud.',
'Distingue oficios, memorándums, cartas y resoluciones según finalidad, competencia de firma y procedimiento. Registra fecha, asunto, antecedentes, destinatario y acción solicitada.',
'Atiende consultas internas/externas con claridad, registro, plazo y seguimiento. Prioriza labores y reporta incidentes o riesgos a jefatura sin ocultar errores ni asumir atribuciones ajenas.'
],case:['Un proveedor conocido pide información interna y trato preferente. Además hay una solicitud formal de acceso a información. Explica cómo responderías.','Abstenerse del trato preferente, informar el posible conflicto, negar acceso informal a datos no autorizados y orientar al canal regular. Tramitar la solicitud formal conforme a reglas de publicidad y reserva aplicables.']},
{id:'competencias',title:'Competencias psicolaborales',summary:'Ocho competencias de las bases con situaciones de trabajo, y preparación STAR.',source:['bases'],lesson:[
'Las bases evalúan adaptación al cambio, asesoría, planeación y organización, compromiso con la organización, orientación al cliente, probidad, eficiencia y colaboración.',
'Practica con experiencias auténticas: Situación, Tarea, Acción y Resultado (STAR). Explica qué hiciste tú, por qué y qué aprendiste; no inventes vivencias.',
'Las situaciones de este módulo ejercitan criterio profesional. No constituyen una prueba psicológica validada ni permiten predecir la clasificación de la comisión.'
],case:['Cierre mensual con cambio en SIGFE, diferencias de inventario y plazo de reporte inmediato. Describe cómo organizarías tus prioridades y coordinarías al equipo.','Establece impacto y plazos, coordina responsables, verifica datos y respaldo, aprende el cambio con apoyo, informa avance y riesgos. Prioriza calidad y oportunidad sin ocultar diferencias.']}
];

// Cada fila: enunciado, respuesta correcta, tres distractores, explicación.
// Se conservan identificadores estables por tema para historial y borradores.
const rows={
conta:[
['Servicio recibido y documentado en noviembre, pago diciembre. ¿Qué refleja el devengo?','Gasto y obligación en noviembre, si se cumplen los criterios','Gasto solamente en diciembre','Ingreso en noviembre','Ningún registro hasta cierre anual','La recepción y obligación económica determinan el devengo; el desembolso posterior es distinto.'],
['Se paga una cuenta por pagar ya devengada. ¿Asiento conceptual?','Debe cuenta por pagar / Haber banco','Debe gasto / Haber cuenta por pagar','Debe banco / Haber ingreso','Debe activo fijo / Haber banco','Se extingue pasivo y disminuye efectivo; no se duplica el gasto.'],
['Se recibe una transferencia bancaria para cancelar una cuenta por cobrar previamente registrada.','Debe banco / Haber cuenta por cobrar','Debe ingreso / Haber banco','Debe cuenta por cobrar / Haber ingreso','Debe gasto / Haber banco','El cobro elimina el derecho registrado.'],
['El balance de comprobación tiene débitos y créditos iguales. ¿Qué concluyes?','Cuadra aritméticamente, pero aún se deben revisar errores','No existe ningún error','Todas las obligaciones están pagadas','La ejecución es 100%','Una imputación incorrecta puede mantener igualdad de débitos y créditos.'],
['Activo $9.000.000 y pasivos $3.200.000. ¿Patrimonio bajo el modelo simplificado?','$5.800.000','$12.200.000','$3.200.000','$9.000.000','Activos menos pasivos.'],
['¿Qué organismo establece normas contables básicas de la contabilidad general de la Nación?','Contraloría General de la República','SII','ChileCompra','Registro Civil','El marco contable estatal se rige por normativa CGR.'],
['Una cuenta de gasto muestra un cargo duplicado. ¿Primer paso?','Verificar comprobantes y proponer corrección trazable','Eliminar los comprobantes sin registro','Duplicar todos los abonos','Cambiar la fecha de ambos cargos','Identificar origen, validar y corregir por el procedimiento habilitado.'],
['¿Cómo estudiar el Oficio CGR 60.820/2005 citado por el INH?','Revisar su alcance histórico junto con la normativa NICSP-CGR vigente','Usarlo como única norma sin comprobar vigencia','Ignorarlo porque toda norma antigua es inútil','Sustituirlo por reglas privadas de IVA','Las bases lo exigen como referencia; contrasta vigencia y modificaciones.'],
['¿Qué control ayuda al cierre mensual?','Conciliar auxiliares, verificar corte, ajustes y saldos','Registrar solo los pagos','Mover diferencias a cualquier cuenta','Omitir cuentas sin movimientos del mes','La evidencia y conciliación permiten identificar inconsistencias antes de reportar.']
],
presupuesto:[
['¿Qué regula principalmente el DL 1.263?','Administración financiera del Estado','Impuesto específico a bebidas','Inscripción de bienes raíces privados','Licencias de conducir','Marco de recursos, presupuesto y administración financiera pública.'],
['Presupuesto vigente $80 millones; devengado $52 millones. ¿Avance?','65%','52%','80%','35%','52/80 × 100 = 65%.'],
['Presupuesto inicial $30 millones, aumento autorizado $5 millones y rebaja $2 millones. ¿Vigente?','$33 millones','$37 millones','$30 millones','$27 millones','30+5−2 = 33.'],
['El devengado es $40 millones y el pagado $34 millones. En el caso simple, ¿saldo devengado pendiente de pago?','$6 millones','$74 millones','$34 millones','$40 millones','40−34 = 6, suponiendo que todos los pagos pertenecen a ese devengo.'],
['¿Qué revisar antes de comprometer un gasto?','Disponibilidad presupuestaria, imputación y autorización','Solo saldo de caja','Solo existencia de factura','Monto del presupuesto de otra institución','El compromiso debe respetar los recursos autorizados y sus restricciones.'],
['¿Qué documento determina condiciones particulares del presupuesto además de montos?','Glosas presupuestarias aplicables','Cartola bancaria','Guía de despacho','Certificado de asistencia','Las glosas establecen condiciones o información sobre partidas.'],
['¿Cuál es la finalidad de un programa de caja?','Prever ingresos, egresos y disponibilidad de fondos','Reemplazar el estado de ejecución presupuestaria','Determinar únicamente depreciación','Eliminar la obligación de conciliar','Ayuda a planificar liquidez y pagos.'],
['¿Dónde revisar instrucciones anuales de ejecución?','DIPRES y normativa presupuestaria del ejercicio','Una planilla sin fuente','Registro Civil','La ley de un país distinto','Consulta Ley de Presupuestos e instrucciones del año aplicable.'],
['Compromisos $70 millones en presupuesto de $90 millones. ¿Saldo no comprometido en el caso simplificado?','$20 millones','$160 millones','$70 millones','$90 millones','90−70 = 20, sujeto a restricciones y ajustes del presupuesto.']
],
sigfe:[
['¿Cuál es el propósito principal de SIGFE 2.0?','Registrar ejecución financiera, presupuestaria y contable estatal','Emitir cédulas de identidad','Administrar redes sociales','Sustituir todos los sistemas tributarios','SIGFE apoya gestión financiera del Gobierno Central.'],
['¿Qué componente captura operaciones presupuestarias, contables y tesorería?','SIGFE Transaccional','Registro Civil','Mercado Público','SII RCV','El componente transaccional registra hechos operativos.'],
['¿Qué función cumple Gestión y Agregación?','Consolidar y exponer información del Gobierno Central','Aprobar permiso de circulación','Digitalizar solo firmas','Borrar registros del transaccional','Apoya consolidación y reportabilidad.'],
['¿Qué revisar si una factura llega por interoperabilidad y alguien quiere ingresarla manualmente?','Si ya existe devengo para evitar duplicidad','Cambiar el folio para ingresarla dos veces','Pagar primero','Crear un proveedor falso','Se debe controlar identidad del documento y estado previo.'],
['Compra comprometida, recepción conforme y factura validada: siguiente control típico.','Reconocer o validar el devengo antes de tramitar pago','Anular disponibilidad automáticamente','Registrar una venta','Esperar sin control hasta fin de año','El devengo y la obligación preceden al pago en este flujo didáctico.'],
['¿Qué módulo corresponde a emisión/pago de transferencias y cheques?','Tesorería y funciones habilitadas de pago','Gestión de usuarios del SII','Inventario físico exclusivamente','Recursos humanos exclusivamente','El pago pertenece al flujo de tesorería.'],
['Se detecta imputación incorrecta en SIGFE.','Usar procedimiento de corrección autorizado y registrar evidencia','Modificar directamente la base de datos','Crear otro gasto sin anular el primero','Ocultar el error del reporte','Preserva trazabilidad y evita inconsistencias.'],
['Antes de generar un reporte de cierre, ¿qué parámetro es esencial?','Institución, ejercicio, período y alcance de datos','Color de pantalla','Nombre personal del analista','Número de ventanas abiertas','El reporte debe corresponder a la entidad y período correctos.'],
['¿Para qué sirven catálogos y clasificadores en SIGFE Configuración?','Parametrizar la información financiera y presupuestaria','Autenticar facturas ante SII exclusivamente','Entregar créditos bancarios','Desactivar controles contables','Permiten organizar y clasificar operaciones conforme al contexto institucional.']
],
tesoreria:[
['Saldo cartola $2.000.000, cheque pendiente $150.000, depósito en tránsito $50.000. ¿Cartola ajustada?','$1.900.000','$2.200.000','$2.100.000','$1.800.000','2.000.000−150.000+50.000.'],
['Saldo libro $3.050.000; cargo bancario no registrado de $50.000. ¿Libro ajustado?','$3.000.000','$3.100.000','$3.050.000','$2.950.000','Registrar cargo con evidencia: 3.050.000−50.000.'],
['Un proveedor avisa por correo un cambio de cuenta bancaria.','Verificar identidad y cambio por el canal autorizado antes de pagar','Actualizar y pagar con el correo únicamente','Transferir a una cuenta personal del funcionario','Pagar ambas cuentas','Control de beneficiario y prevención de fraude.'],
['¿Qué diferencia un cheque pendiente en conciliación?','Emitido y registrado en libro, aún no debitado en cartola','Cheque ya debitado dos veces','Depósito registrado solo en banco','Gasto aún sin autorización','Es una diferencia temporal; no se registra nuevamente por este solo motivo.'],
['¿Qué control previene un pago duplicado?','Cruzar RUT, folio, monto, estado y comprobante anterior','Revisar solo nombre del proveedor','Pagar todas las facturas sin fecha','Eliminar el historial de pagos','La validación de identidad y estado detecta facturas ya pagadas.'],
['¿Cuál es una separación de funciones adecuada?','Preparar nómina, autorizar y ejecutar con roles distintos cuando sea posible','Una sola persona crea proveedor y aprueba sin revisión','El proveedor aprueba su pago','El conciliador oculta sus ajustes','Ayuda a prevenir errores y fraude.'],
['¿Qué verificar antes de pagar viáticos?','Autorización de comisión, período, monto y respaldo requerido','Solo la cuenta bancaria','Solo la antigüedad del funcionario','Ningún antecedente si hay presupuesto','El pago debe corresponder a una comisión y respaldo válido.'],
['Caja inicial $2,5 millones; cobros $0,8 millones y pagos $1,6 millones. ¿Caja proyectada?','$1,7 millones','$4,9 millones','$0,9 millones','$3,3 millones','2,5+0,8−1,6 = 1,7.'],
['Una diferencia de conciliación continúa sin explicación.','Documentar, investigar y escalar antes de ajustar','Forzar saldo con cuenta de gasto','Eliminar la cartola','Aprobar sin observación','Nunca fabricar un ajuste para cuadrar.']
],
tributos:[
['Monto neto afecto $250.000, IVA 19%. ¿Total?','$297.500','$269.000','$47.500','$250.019','250.000 × 1,19 = 297.500.'],
['Factura afecta por $119.000 total. ¿Neto?','$100.000','$96.390','$119.000','$141.610','119.000/1,19 = 100.000.'],
['Factura por $595.000 y nota de crédito por $119.000 (ambos totales). ¿Saldo?','$476.000','$714.000','$500.000','$119.000','595.000−119.000 = 476.000.'],
['¿Qué revisar al comparar DTE y RCV?','RUT, folio, fecha, montos y tratamiento','Solo color del archivo PDF','Solo nombre del comprador','Únicamente número de páginas','La correspondencia permite identificar omisiones y diferencias.'],
['¿Qué implica una guía de despacho?','Documenta traslado de bienes, según corresponda','Equivale siempre a factura pagada','Elimina todos los impuestos','Prueba por sí sola una transferencia bancaria','El traslado y la facturación tienen funciones distintas.'],
['¿Para qué sirve una nota de débito en el caso de aumento documentado?','Ajustar al alza el documento de referencia cuando corresponda','Reducir siempre el valor de la compra','Registrar una remuneración','Reemplazar la conciliación bancaria','El ajuste debe estar vinculado al documento y justificado.'],
['Compra pública afecta IVA. ¿Se puede presumir crédito fiscal recuperable?','No, se debe revisar situación y tratamiento aplicable','Sí, siempre','Solo porque fue pagada con cheque','Nunca se registra el IVA','La recuperabilidad depende de las reglas tributarias y el caso.'],
['Honorario bruto $500.000, retención hipotética informada de 15%. ¿Líquido?','$425.000','$575.000','$485.000','$75.000','500.000×0,85 = 425.000. Tasa del ejercicio, no tasa legal universal.'],
['Ventas afectas netas $300.000; compras con crédito admisible neto $100.000. ¿IVA neto didáctico?','$38.000','$57.000','$19.000','$76.000','Débito 57.000 menos crédito 19.000 = 38.000, sin otros ajustes.']
],
compras:[
['¿Qué norma regula las compras públicas según las bases?','Ley 19.886 y su reglamento vigente','Ley de tránsito','Solo un manual privado','Ninguna norma','La Ley 19.886 y las modificaciones y reglamento aplicables enmarcan compras públicas.'],
['¿Qué reglamento fue aprobado en 2024 para la Ley 19.886?','DS 661/2024 de Hacienda','DS 577 de bienes muebles','DL 1.939','DFL 29','Revisa DS 661 y versiones posteriores en ChileCompra.'],
['¿Qué acredita mejor que los bienes fueron recibidos conforme?','Constancia de recepción validada y documentación asociada','Orden de compra por sí sola','Cotización sin firma','Correo de un tercero ajeno','Recepción conforme es distinta de ordenar o pagar.'],
['Un familiar participa como proveedor en un proceso que revisas.','Informar conflicto y abstenerse según reglas aplicables','Favorecer al familiar','Ocultar la relación','Compartir ofertas competidoras','Imparcialidad y gestión de conflictos protegen la probidad.'],
['¿Qué es improcedente al diseñar una adquisición?','Dividirla artificialmente para eludir el procedimiento','Definir necesidad','Revisar disponibilidad','Documentar criterios','No eludir el mecanismo aplicable mediante fraccionamiento artificial.'],
['Se rinden $100.000, pero comprobantes válidos suman $82.000.','Observar $18.000 y solicitar regularización respaldada','Aprobar todo','Inventar comprobante de $18.000','Registrar los $82.000 dos veces','La diferencia necesita explicación y subsanación.'],
['¿Qué característica debe evaluarse en una rendición?','Pertinencia, autenticidad, oportunidad, consistencia y montos','Solo diseño del comprobante','Solo cantidad de páginas','Únicamente nombre del revisor','Revisar relación con el fin autorizado y documentos.'],
['Anticipo $300.000; gastos aceptados $245.000. ¿Saldo por justificar o reintegrar?','$55.000','$545.000','$245.000','$300.000','300.000−245.000 = 55.000.'],
['¿Qué evidencia resguardar para una compra?','Expediente con autorizaciones, selección, orden, recepción, DTE y pago según corresponda','Solo captura de pantalla del correo','Solo comprobante de transferencia','Ninguna si el proveedor es conocido','La trazabilidad comprende las distintas etapas de adquisición.']
],
inventario:[
['¿Qué norma es el reglamento de bienes muebles fiscales citado en las bases?','DS 577','Ley 20.285','Ley 19.553','DL 1.263','El DS 577 regula bienes muebles fiscales; revisar vigencia y procedimiento.'],
['¿Qué referencia de las bases es el art. 24 del DL 1.939?','Normas de bienes muebles destinados a la administración estatal','Cálculo de impuesto único','Asignación de modernización','Transparencia activa','La referencia trata de bienes del Estado; consultar texto actualizado.'],
['Equipo de $900.000, residual $100.000, vida 4 años. ¿Depreciación lineal anual?','$200.000','$225.000','$800.000','$100.000','(900.000−100.000)/4 = 200.000.'],
['Activo de costo $1.000.000 y depreciación acumulada $300.000, sin deterioro. ¿Valor libro?','$700.000','$1.300.000','$300.000','$1.000.000','Costo menos depreciación acumulada.'],
['Un activo está en el inventario, pero no aparece en bodega.','Investigar traslado, custodia y respaldos antes de regularizar','Darlo de baja inmediatamente sin respaldo','Crear un activo duplicado','Ocultar la diferencia','Verificación física y documentación preceden cualquier ajuste.'],
['¿Qué datos respaldan un alta de activo?','Identificación, recepción, costo, ubicación y responsable','Solo descripción genérica','Solo número de factura sin recepción','Solo color del activo','Datos identificadores, costo y custodia permiten conciliación y control.'],
['¿Cómo proceder ante bien fiscal inutilizable?','Aplicar procedimiento y autorización de baja, actualizar registros','Desechar sin autorización','Regalarlo sin registro','Mantenerlo siempre como operativo','Las bajas deben cumplir el marco de bienes y normas contables.'],
['El auxiliar de inventario suma $12 millones y mayor $11,8 millones. ¿Diferencia?','$200.000','$23.800.000','$1.200.000','$118.000','12.000.000−11.800.000 = 200.000; investigar antes de ajustar.'],
['¿Qué hacer con el Oficio CGR 80.008/2012 mencionado en las bases?','Revisarlo sobre incorporación de bienes de uso y contrastarlo con instrucciones vigentes','Aplicarlo sin considerar cambios normativos','Confundirlo con una ley tributaria','Usarlo para calcular viáticos','Es una referencia específica del temario; verificar alcance y normativa actual.']
],
remuneraciones:[
['Haberes $1.200.000, descuentos total $180.000. ¿Líquido?','$1.020.000','$1.380.000','$180.000','$1.200.000','1.200.000−180.000 = 1.020.000.'],
['¿Qué documentos deben cotejarse para una nómina?','Novedades autorizadas, haberes, descuentos y liquidaciones','Solo lista de nombres','Solo saldo de caja','Únicamente documento de identidad','La nómina debe reflejar antecedentes válidos del período.'],
['¿Qué ley regula la asignación de modernización citada?','Ley 19.553','Ley 20.285','DL 1.939','Ley 19.886','Revisa texto actualizado, componentes y condiciones.'],
['¿Qué materia trata la Ley 19.882 citada?','Políticas de personal público','Guías de despacho electrónicas','Bienes muebles exclusivamente','Receta de impuestos a ventas','Normativa de política de personal y modificaciones relacionadas.'],
['Los descuentos de una nómina suman $90.000. ¿Qué debes hacer?','Identificar beneficiarios/obligaciones y conciliar enteros y registros','Considerarlos ingresos libres del servicio','Pagar solo parte sin respaldo','Sumarlos al líquido del trabajador','Los descuentos normalmente generan obligaciones con terceros según su naturaleza.'],
['Una novedad de remuneración no tiene autorización formal.','Solicitar validación a UGDP y seguir procedimiento antes de incorporarla','Ingresarla igualmente para evitar retraso','Cambiar la fecha manualmente','Ocultarla al supervisor','El control exige antecedente autorizado y trazable.'],
['¿Por qué no se debe asumir la asignación trimestral como automática para toda persona?','Depende de reglas, elegibilidad y condiciones aplicables','Porque la modernización nunca se paga','Porque IVA reemplaza remuneración','Porque el trimestre siempre dura dos meses','Las bases incluyen condiciones de metas y componente colectivo.'],
['Nómina de tres líquidos $850.000, $920.000, $780.000. ¿Total de TEF?','$2.550.000','$2.650.000','$1.750.000','$2.450.000','850.000+920.000+780.000.'],
['¿Qué hacer si total contable de remuneraciones no coincide con nómina?','Reconciliar diferencias por persona/concepto y validar antes de pagar','Ajustar al azar','Pagar dos veces','Eliminar descuentos','Revisar origen, período y consistencia entre áreas.']
],
reportes:[
['¿Cuál es el propósito de un estado de resultados?','Presentar ingresos y gastos/resultados del período','Listar contraseñas','Autorizar por sí mismo nuevas compras','Mostrar solamente cheques emitidos','Distingue desempeño del período de situación financiera.'],
['¿Qué muestra un estado de situación financiera?','Activos, pasivos y patrimonio a fecha determinada','Solo ventas del año','Solo ejecución de metas','Solo usuarios SIGFE','Presenta posición financiera a una fecha.'],
['En Excel, ¿qué función suma importes según varios criterios?','SUMAR.SI.CONJUNTO','CONTAR.BLANCO','HOY','IZQUIERDA','Permite sumar, por ejemplo, monto de una cuenta y mes.'],
['¿Qué herramienta agrupa movimientos por cuenta y mes para analizar totales?','Tabla dinámica','Cambiar fuente','Comentario de celda','Zoom','Resume y cruza categorías de un origen trazable.'],
['¿Qué usar para detectar folios repetidos en una columna?','CONTAR.SI sobre el folio, verificando además RUT cuando aplica','PROMEDIO de texto','HOY en cada celda','Formato de moneda','Contar ocurrencias ayuda a detectar posibles duplicados.'],
['¿Qué entidad se asocia a formulación/seguimiento del presupuesto nacional?','DIPRES','Registro Civil','SII exclusivamente','ChileAtiende exclusivamente','Dirección de Presupuestos cumple funciones presupuestarias.'],
['¿Qué organismo se asocia directamente al registro y control tributario de DTE?','SII','TGR','DIPRES','Servicio Civil','SII administra sistemas tributarios y RCV.'],
['¿Qué información debe tener un reporte de diferencia a jefatura?','Fuente, período, monto, causa, impacto y acción propuesta','Solo una cifra sin contexto','Opinión sin respaldo','Nombre del programa utilizado','Un reporte útil permite decidir y dar seguimiento.'],
['Mayor $1.875.000 y auxiliar $1.825.000. ¿Diferencia absoluta?','$50.000','$3.700.000','$500.000','$5.000','1.875.000−1.825.000 = 50.000.']
],
admin:[
['¿Qué regula la Ley 20.285?','Acceso a información pública y transparencia','Únicamente tipo de cambio','Compras de bienes privados','Depreciación lineal','Incluye reglas de publicidad y excepciones legales.'],
['Una solicitud de información contiene datos cuya publicidad requiere evaluación.','Canalizar según procedimiento y verificar causales de reserva y protección','Publicar todo de inmediato','Rechazar todo sin fundamento','Compartir por correo personal','Debe revisarse el marco de publicidad, excepciones y protección.'],
['¿Cuál es la norma del Estatuto Administrativo citada en el concurso?','Ley 18.834, texto refundido DFL 29','Ley 19.886 únicamente','DS 577 únicamente','Ley de IVA únicamente','El DFL 29 contiene texto refundido del Estatuto Administrativo.'],
['La jefatura pide omitir una irregularidad del informe.','Mantener evidencia y canalizar oportunamente conforme al procedimiento','Ocultarla para cumplir el plazo','Destruir los respaldos','Modificar cifras sin autorización','La probidad exige información íntegra y actuación responsable.'],
['¿Qué documento usar para comunicación interna formal si el procedimiento lo establece?','Memorándum','Factura de venta','Cheque','Guía de despacho','El memorándum es un vehículo habitual de comunicación interna.'],
['¿Qué es indispensable al preparar una resolución?','Verificar competencia, antecedentes, fundamento y firma autorizada','Aprobarla como analista sin facultades','Copiar una firma','Omitir el asunto','Los actos administrativos siguen competencias y procedimientos específicos.'],
['Una unidad solicita un reporte urgente; no has concluido la conciliación.','Informar estado, límites y plazo realista; entregar datos validados','Entregar cifras sin verificar como definitivas','Ignorar la solicitud','Inventar datos de avance','Transparencia sobre calidad y disponibilidad de información.'],
['¿Cuál es el principio que protege contra favorecer intereses particulares?','Probidad e imparcialidad','Velocidad por sobre controles','Preferencia personal','Confidencialidad usada para encubrir','El ejercicio público exige decisiones en interés general.'],
['¿Cuál es una evidencia útil al responder un requerimiento?','Registro de solicitud, respuesta, fecha y antecedentes','Conversación informal sin rastro','Archivo con datos ajenos','Solo memoria del funcionario','Trazabilidad facilita seguimiento y control.']
],
competencias:[
['Adaptación: cambia el procedimiento SIGFE durante el cierre.','Revisar instrucciones, pedir apoyo y planificar ajuste informando riesgos','Seguir usando el flujo obsoleto sin avisar','Suspender indefinidamente todas las tareas','Inventar pasos para terminar','Flexibilidad responsable, aprendizaje y comunicación.'],
['Asesoría: un área desconoce cómo respaldar una rendición.','Explicar requisitos con ejemplos y verificar comprensión','Responder solo con una sigla','Aprobar sin documentación','Realizar una crítica personal','Transmitir criterio técnico de forma clara y útil.'],
['Planeación: coinciden tres reportes al mismo plazo.','Ordenar por impacto, acordar prioridades y monitorear avances','Elegir el más fácil sin informar','Aceptar todos sin plan','Ocultar retrasos hasta el último día','Priorizar, anticipar riesgos y coordinar.'],
['Compromiso: detectas una oportunidad para reducir reprocesos.','Proponer mejora alineada con metas y controles','Aplicarla sin evaluar consecuencias','Ignorarla porque no es tu tarea','Eliminar revisiones para aparentar rapidez','Mejora institucional responsable.'],
['Orientación al cliente: un usuario necesita ayuda contable urgente.','Clarificar necesidad, orientar y acordar seguimiento','Derivarlo sin explicar','Prometer algo imposible','Entregar datos reservados para agilizar','Ayudar oportunamente sin transgredir procedimientos.'],
['Probidad: un proveedor ofrece un regalo a cambio de acelerar pago.','Rechazar, documentar y canalizar según procedimiento','Aceptar si el monto es pequeño','Aceptar y acelerar pago','Solicitar otro beneficio','Protege imparcialidad, recursos y confianza pública.'],
['Eficiencia: una conciliación manual demora horas.','Proponer automatización comprobando datos y controles','Eliminar conciliación','Registrar diferencias como gasto sin análisis','Comprar una herramienta sin autorización','Optimizar recursos sin sacrificar control.'],
['Colaboración: bodega y contabilidad no coinciden en saldos.','Reunir evidencias y coordinar revisión conjunta sin culpar','Exigir cambios sin antecedentes','Ignorar al otro equipo','Responsabilizar a alguien sin verificar','Solución conjunta, escucha y evidencia.']
]};
export function inhBank(moduleIndex){
 return inhTopics.flatMap(topic=>rows[topic.id].map((r,i)=>({id:'inh-'+topic.id+'-'+String(i+1).padStart(2,'0'),m:moduleIndex,topic:topic.id,text:r[0],options:r.slice(1,5),answer:0,explanation:r[5]})));
}
export const inhInterview=[
 ['Adaptación al cambio','Cuéntame sobre un cambio de sistema, procedimiento o prioridad que tuviste que asumir.','Explica cómo aprendiste, cómo ajustaste el plan y el resultado.'],
 ['Asesoría','Describe cómo orientaste a alguien para resolver una duda contable o administrativa.','Muestra claridad técnica, respeto y confirmación de comprensión.'],
 ['Planeación y organización','Relata una ocasión en que tuviste varios cierres o plazos simultáneos.','Describe criterios de prioridad, herramientas, responsables y seguimiento.'],
 ['Compromiso institucional','¿Qué experiencia demuestra tu compromiso con la calidad de un proceso?','Relaciona la acción con objetivos y uso responsable de recursos.'],
 ['Orientación al cliente','Describe una solicitud difícil de un usuario interno o externo.','Explica escucha, acuerdo de plazo, respuesta y verificación.'],
 ['Probidad','Relata cómo actuaste ante una diferencia, error o solicitud contraria al procedimiento.','Menciona evidencia, comunicación, límites y canal de escalamiento.'],
 ['Eficiencia','Cuenta una mejora de proceso que haya reducido tiempos o errores.','Explica el antes y después, medidas de control y resultados reales.'],
 ['Colaboración','Describe una conciliación o tarea que exigió coordinación con otras áreas.','Destaca tu aporte, acuerdos y manejo respetuoso del desacuerdo.'],
 ['Comisión · motivación','¿Por qué te interesa el cargo de Contadora Auditora del INH?','Conecta experiencia, servicio público y funciones concretas del cargo.'],
 ['Comisión · experiencia','¿Qué experiencia anterior transferirías a contabilidad, presupuesto o tesorería del INH?','Usa ejemplos reales y distingue lo que sabes de lo que necesitas aprender.'],
 ['Comisión · conocimiento técnico','¿Cómo ejecutarías un cierre con diferencias entre auxiliares y registros contables?','Explica conciliación, investigación, corrección autorizada y reporte.'],
 ['Comisión · aprendizaje','Si aún no dominas SIGFE o un área de contabilidad gubernamental, ¿cómo cerrarías esa brecha?','Expón una ruta concreta de capacitación y práctica; no afirmes experiencia inexistente.'],
 ['Comisión · primeros meses','¿Cómo organizarías tus prioridades durante los primeros tres meses en el cargo?','Considera procesos, normativa, controles, coordinación y entregables verificables.']
];
export const inhDocs=[
 'Cédula de identidad',
 'Título profesional de Contador(a) Auditor(a) (excluyente)',
 'Certificados de capacitación: actividad, institución, fechas, aprobación y horas',
 'Certificados de experiencia: cargo, funciones, período, firma y timbre; experiencia posterior al título',
 'Declaración jurada de requisitos e inhabilidades',
 'Currículum propio y CV online completo',
 'Revisar correo registrado y asistir a las etapas citadas',
 'Revisar requisitos generales y compatibilidades del Estatuto Administrativo y bases',
 'Verificar documentos cargados y aceptados en el Portal de Empleos Públicos'
];
export function technicalPoints(correct,total){
 if(!total)return 0;
 const pct=100*correct/total;
 return pct>=86?15:pct>=70?10:0;
}
export function estimateSelection({tech,title,courses,training,experience,psych,global}){
 const admissible=title===20&&[15,10].includes(tech)&&[5,10].includes(experience)&&[5,15].includes(psych)&&[10,20].includes(global);
 const total=tech+title+courses+training+experience+psych+global;
 return {total,admissible:admissible&&total>=50};
}
