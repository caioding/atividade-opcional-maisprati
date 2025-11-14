const readline = require('readline');
function ask(q){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,ans=>{rl.close();res(ans);});});}
// Sistema simples de reservas de hotéis
const hotels = [];
const reservas = [];
let nextHotelId = 1;
let nextReservaId = 1;
async function adicionarHotel(){
  const nome = (await ask('Nome do hotel: ')).trim();
  const cidade = (await ask('Cidade: ')).trim();
  const quartosTotais = Number(await ask('Quartos totais: '));
  const disponiveis = Number(await ask('Quartos disponíveis: '));
  const h = { id: nextHotelId++, nome, cidade, quartosTotais, disponiveis };
  hotels.push(h);
  console.log('Hotel adicionado:', h);
}
function buscarPorCidade(cidade){
  return hotels.filter(h=>h.cidade.toLowerCase()===cidade.toLowerCase());
}
async function fazerReserva(){
  const idHotel = Number(await ask('ID do hotel: '));
  const hotel = hotels.find(h=>h.id===idHotel);
  if(!hotel){ console.log('Hotel não encontrado.'); return; }
  if(hotel.disponiveis<=0){ console.log('Sem quartos disponíveis neste hotel.'); return; }
  const nomeCliente = (await ask('Nome do cliente: ')).trim();
  const r = { idReserva: nextReservaId++, idHotel: hotel.id, nomeCliente };
  reservas.push(r);
  hotel.disponiveis--;
  console.log('Reserva realizada:', r);
}
async function cancelarReserva(){
  const id = Number(await ask('ID da reserva a cancelar: '));
  const idx = reservas.findIndex(r=>r.idReserva===id);
  if(idx===-1){ console.log('Reserva não encontrada.'); return; }
  const r = reservas.splice(idx,1)[0];
  const hotel = hotels.find(h=>h.id===r.idHotel);
  if(hotel) hotel.disponiveis++;
  console.log('Reserva cancelada:', r);
}
function listarReservas(){
  if(reservas.length===0) { console.log('Nenhuma reserva.'); return; }
  for(const r of reservas){
    const hotel = hotels.find(h=>h.id===r.idHotel);
    console.log(`Reserva ${r.idReserva} - Hotel: ${hotel?hotel.nome:'(removido)'} - Cliente: ${r.nomeCliente}`);
  }
}
async function menu(){
  while(true){
    console.log('\n--- Sistema de Reservas ---');
    console.log('1) Adicionar hotel');
    console.log('2) Buscar hotéis por cidade');
    console.log('3) Fazer reserva');
    console.log('4) Cancelar reserva');
    console.log('5) Listar reservas');
    console.log('6) Mostrar hotéis');
    console.log('0) Sair');
    const op = (await ask('Opção: ')).trim();
    if(op==='0') break;
    try{
      if(op==='1') await adicionarHotel();
      else if(op==='2'){
        const c = (await ask('Cidade: ')).trim();
        const encontrados = buscarPorCidade(c);
        if(encontrados.length===0) console.log('Nenhum hotel encontrado nessa cidade.');
        else console.log('Hotéis encontrados:\n', encontrados);
      }
      else if(op==='3') await fazerReserva();
      else if(op==='4') await cancelarReserva();
      else if(op==='5') listarReservas();
      else if(op==='6') console.log('Hotéis:', hotels);
      else console.log('Opção inválida.');
    }catch(e){ console.log('Erro:', e.message); }
  }
  console.log('Saindo do sistema.');
}
// Demo non-interactive mode for validation
function runDemo(){
  // Seed two hotels
  hotels.push({ id: nextHotelId++, nome: 'Hotel One', cidade: 'CityA', quartosTotais: 10, disponiveis: 10 });
  hotels.push({ id: nextHotelId++, nome: 'Hotel Two', cidade: 'CityA', quartosTotais: 5, disponiveis: 5 });
  console.log('Hotéis em memória:', hotels);
  // Buscar por cidade
  console.log('Buscar CityA:', buscarPorCidade('CityA'));
  // Fazer uma reserva programaticamente
  const h = hotels[0];
  reservas.push({ idReserva: nextReservaId++, idHotel: h.id, nomeCliente: 'Alice' });
  h.disponiveis--;
  // Listar reservas e hotéis
  listarReservas();
  console.log('Hotéis após reserva:', hotels);
}
// Apenas iniciar o menu quando executado diretamente
if(require.main === module){
  if(process.env.DEMO==='1') runDemo();
  else menu();
}
