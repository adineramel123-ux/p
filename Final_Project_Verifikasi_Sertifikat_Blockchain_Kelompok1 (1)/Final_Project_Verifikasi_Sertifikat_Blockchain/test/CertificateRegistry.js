const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CertificateRegistry", function () {
  let registry, owner, other, newOwner;
  const id = ethers.id("CERT-2026-0001");
  const hash = ethers.keccak256(ethers.toUtf8Bytes("contoh-dokumen-sertifikat"));
  const wrongHash = ethers.keccak256(ethers.toUtf8Bytes("dokumen-berbeda"));
  const id2 = ethers.id("CERT-2026-0002");

  beforeEach(async function () {
    [owner, other, newOwner] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("CertificateRegistry");
    registry = await Factory.deploy();
    await registry.waitForDeployment();
  });

  it("1 owner adalah deployer", async () => expect(await registry.owner()).to.equal(owner.address));
  it("2 owner menerbitkan sertifikat", async () => {
    await expect(registry.issueCertificate(id, hash)).to.emit(registry, "CertificateIssued");
    expect((await registry.getCertificate(id)).exists).to.equal(true);
  });
  it("3 non-owner tidak dapat menerbitkan", async () => {
    await expect(registry.connect(other).issueCertificate(id, hash)).to.be.revertedWith("Only owner");
  });
  it("4 menolak ID kosong", async () => {
    await expect(registry.issueCertificate(ethers.ZeroHash, hash)).to.be.revertedWith("Empty certificate ID");
  });
  it("5 menolak hash kosong", async () => {
    await expect(registry.issueCertificate(id, ethers.ZeroHash)).to.be.revertedWith("Empty document hash");
  });
  it("6 menolak ID duplikat", async () => {
    await registry.issueCertificate(id, hash);
    await expect(registry.issueCertificate(id, wrongHash)).to.be.revertedWith("Certificate already exists");
  });
  it("7 verifikasi hash cocok dan aktif", async () => {
    await registry.issueCertificate(id, hash);
    const r = await registry.verifyCertificate(id, hash);
    expect(r.valid).to.equal(true); expect(r.revoked).to.equal(false);
  });
  it("8 verifikasi hash salah gagal", async () => {
    await registry.issueCertificate(id, hash);
    expect((await registry.verifyCertificate(id, wrongHash)).valid).to.equal(false);
  });
  it("9 ID tidak dikenal gagal diverifikasi", async () => {
    const r = await registry.verifyCertificate(id2, hash);
    expect(r.valid).to.equal(false); expect(r.revoked).to.equal(false);
  });
  it("10 owner mencabut sertifikat", async () => {
    await registry.issueCertificate(id, hash);
    await expect(registry.revokeCertificate(id)).to.emit(registry, "CertificateRevoked");
    const r = await registry.verifyCertificate(id, hash);
    expect(r.valid).to.equal(false); expect(r.revoked).to.equal(true);
  });
  it("11 non-owner tidak dapat mencabut", async () => {
    await registry.issueCertificate(id, hash);
    await expect(registry.connect(other).revokeCertificate(id)).to.be.revertedWith("Only owner");
  });
  it("12 tidak dapat mencabut sertifikat yang tidak ada", async () => {
    await expect(registry.revokeCertificate(id)).to.be.revertedWith("Certificate not found");
  });
  it("13 tidak dapat mencabut dua kali", async () => {
    await registry.issueCertificate(id, hash); await registry.revokeCertificate(id);
    await expect(registry.revokeCertificate(id)).to.be.revertedWith("Certificate already revoked");
  });
  it("14 owner dapat dipindahkan", async () => {
    await expect(registry.transferOwnership(newOwner.address)).to.emit(registry, "OwnershipTransferred");
    expect(await registry.owner()).to.equal(newOwner.address);
  });
  it("15 menolak owner baru zero address", async () => {
    await expect(registry.transferOwnership(ethers.ZeroAddress)).to.be.revertedWith("Zero address");
  });
});