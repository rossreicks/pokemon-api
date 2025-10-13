import fs from 'node:fs';
import path from 'node:path';
import { faker } from '@faker-js/faker';

function generateCardId() {
  return faker.string.uuid();
}

// Generate timestamp between one year ago and today
function generateTimestamp() {
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  
  const timestamp = faker.date.between({
    from: oneYearAgo,
    to: new Date()
  });
  
  return Math.floor(timestamp.getTime() / 1000).toString();
}

// Generate a single sale record using faker
function generateSaleRecord() {
  return {
    timestamp: generateTimestamp(),
    card_id: generateCardId(),
    seller_username: faker.internet.email(),
    buyer_username: faker.internet.email(),
    sale_price: Number.parseFloat(faker.commerce.price({ min: 1, max: 10000, dec: 2 }))
  };
}

// Generate mock data for a single Pokemon
function generatePokemonSalesData() {
  const salesData = [];
  
  // Generate 1000 records for this Pokemon
  for (let i = 0; i < 1000; i++) {
    // @ts-ignore
    salesData.push(generateSaleRecord());
  }
  
  return salesData;
}

// Generate and save individual files for each Pokemon
function generateMockDataFiles(outputDir: string) {
  console.log('Starting mock data generation...');
  
  // Create output directory if it doesn't exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Generate data for Pokemon IDs 1-898
  for (let pokemonId = 1; pokemonId <= 898; pokemonId++) {
    if (pokemonId % 50 === 0) {
      console.log(`Generated data for Pokemon ${pokemonId}/898`);
    }
    
    const salesData = generatePokemonSalesData();
    const filePath = path.join(outputDir, `${pokemonId}.json`);
    
    // Write individual file for this Pokemon
    fs.writeFileSync(filePath, JSON.stringify(salesData, null, 2));
  }
  
  console.log('Mock data generation complete!');
}

// Main execution
async function main() {
  try {
    console.log('🚀 Starting mock sales data generation...');
    console.log('📊 Generating 1000 records for each Pokemon (1-898)');
    console.log('📁 Creating individual files in bin/sales_data_generated/');
    console.log('⏰ This may take a few moments...\n');
    
    const startTime = Date.now();
    const outputDir = './bin/sales_data_generated';
    
    generateMockDataFiles(outputDir);
    
    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.log('\n✅ Successfully generated mock data!');
    console.log('📁 Files saved to: ${outputDir}/');
    console.log('📄 Total files created: 898 (1.json through 898.json)');
    console.log('📈 Total records: ${898 * 1000} (898 Pokemon × 1000 records each)');
    console.log('⏱️  Generation time: ${duration} seconds');
    
    // Calculate total directory size
    const files = fs.readdirSync(outputDir);
    let totalSize = 0;
    for (const file of files) {
      const filePath = path.join(outputDir, file);
      const stats = fs.statSync(filePath);
      totalSize += stats.size;
    }
    const totalSizeInMB = (totalSize / (1024 * 1024)).toFixed(2);
    console.log(`💾 Total directory size: ${totalSizeInMB} MB`);
    console.log(`📊 Average file size: ${(totalSize / files.length / 1024).toFixed(2)} KB`);
    
  } catch (error) {
    console.error('❌ Error generating mock data:', error);
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

export { generateMockDataFiles, generatePokemonSalesData, generateSaleRecord, generateCardId, generateTimestamp };
