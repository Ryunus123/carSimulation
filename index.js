function carSimulator(marka, model, kilometre, fiyat) {
   const car = {
    marka: marka,
    model: model,
    kilometre: kilometre,
    fiyat:fiyat,
    depo: 50,
    getPrice: function() {
      return "Arabanın güncel piyasa değeri "+ this.fiyat+" TL'dir."; 
    },
    refuel: function(eklenecekYakit) {
      if(this.depo+eklenecekYakit <= 100) {
        this.depo += eklenecekYakit;
         return "Depo %"+(this.depo)+" doludur.";
      } else {
        this.depo = 100;
        return "Depo %100 doludur";
      }
    },
    drive: function(gidilecekKilometre) {
      let harcananYakit = (gidilecekKilometre/100)*5;
      let degerKaybi = (gidilecekKilometre/100)*50;
      this.depo = this.depo - harcananYakit;
      this.fiyat = this.fiyat - degerKaybi;
      this.kilometre += gidilecekKilometre;
      return "Araba'nın güncel kilometresi: "+this.kilometre;
    }
  }
  return car;
}
const simulator = carSimulator('Toyota', 'Corolla', 40000, 1200000);
console.log(simulator.getPrice());
console.log(simulator.refuel(20));
console.log(simulator.drive(100));

